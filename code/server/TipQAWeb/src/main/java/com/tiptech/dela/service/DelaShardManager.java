package com.tiptech.dela.service;

import com.tiptech.dela.model.ShardInfo;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * DELA Shard Manager - Sequential Sharding Strategy
 *
 * Manages the lifecycle of vector table shards for horizontal scaling.
 * Uses SEQUENTIAL sharding strategy (no business unit dependency).
 *
 * Architecture:
 * - Shards are filled sequentially: S001 → S002 → S003 → ...
 * - Each shard contains max 100K vectors (~1.2GB for 3072d)
 * - Auto-creates new shards when existing shards reach capacity
 * - Tracks shard metadata in dela_vector_shards table
 * - Business unit is stored as metadata only, NOT used for shard selection
 *
 * @author Ramesh Kumar S
 * @version 3.0.0 (Sequential Sharding)
 * @since 2026-02-02
 */
@Service
public class DelaShardManager {

    private static final Logger logger = LoggerFactory.getLogger(DelaShardManager.class);

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private PythonVectorService pythonVectorService;

    @Autowired
    private Environment env;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Value("${dela.enabled:false}")
    private boolean delaEnabled;

    @Value("${dela.sharding.enabled:false}")
    private boolean shardingEnabled;

    @Value("${dela.sharding.strategy:sequential}")
    private String shardStrategy;

    @Value("${dela.sharding.max.elements:100000}")
    private int maxElementsPerShard;

    @Value("${dela.sharding.precreate.count:3}")
    private int precreateShardCount;

    @Value("${dela.sharding.auto.create:true}")
    private boolean autoCreateShards;

    // Locks per dimension to prevent race conditions
    private final ConcurrentHashMap<Integer, Object> dimensionLocks = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        if (!delaEnabled) {
            logger.info("DELA is disabled (dela.enabled=false) — skipping shard initialization");
            return;
        }
        try {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup == null || !Integer.valueOf(1).equals(gSetup.getDelaEnabled())) {
                logger.info("DELA is disabled in G_SETUP (DELA_ENABLED=0) — skipping shard initialization");
                return;
            }
        } catch (Exception e) {
            logger.warn("Could not read G_SETUP at startup — skipping shard initialization: {}", e.getMessage());
            return;
        }
        if (!shardingEnabled) {
            logger.info("DELA sharding is DISABLED (dela.sharding.enabled=false)");
            logger.info("Using legacy single-table mode");
            return;
        }

        logger.info("╔══════════════════════════════════════════════════════════════╗");
        logger.info("║     DELA Multi-Table Sharding ENABLED (Sequential)          ║");
        logger.info("╚══════════════════════════════════════════════════════════════╝");
        logger.info("Strategy: {}", shardStrategy);
        logger.info("Max elements per shard: {:,}", maxElementsPerShard);
        logger.info("Auto-create shards: {}", autoCreateShards);
        logger.info("Pre-create count: {} shards per dimension", precreateShardCount);

        // Ensure sharding tables exist
        ensureShardingTablesExist();

        // Pre-create initial shards
        precreateInitialShards();

        // Display current shard statistics
        displayShardStatistics();
    }

    /**
     * Pre-create initial shards at startup
     * Creates N shards per dimension (e.g., 3 shards for each dimension)
     */
    private void precreateInitialShards() {
        // PHASE 3: Removed 3072d support (deprecated due to poor performance)
        // Modern dimensions: 256d (fastest), 512d, 1024d, 1536d
        String dimensionsStr = env.getProperty("dela.sqlite.vector.supported.dimensions", "256,512,1024,1536");
        String[] dimensions = dimensionsStr.split(",");

        logger.info("┌────────────────────────────────────────────────────");
        logger.info("│ Pre-creating Initial Shards");
        logger.info("├────────────────────────────────────────────────────");
        logger.info("│ Dimensions: {}", String.join(", ", dimensions));
        logger.info("│ Shards per dimension: {}", precreateShardCount);
        logger.info("├────────────────────────────────────────────────────");

        int created = 0;
        int skipped = 0;

        for (String dimStr : dimensions) {
            try {
                int dimension = Integer.parseInt(dimStr.trim());

                // Create N shards for this dimension
                for (int i = 1; i <= precreateShardCount; i++) {
                    try {
                        // Check if shard already exists
                        if (shardExists(dimension, i)) {
                            logger.info("│ ✓ Shard exists: {}d_S{}", dimension, String.format("%03d", i));
                            skipped++;
                            continue;
                        }

                        // Create shard
                        ShardInfo shard = createNewShard(dimension, i);
                        logger.info("│ ✓ Created: {}", shard.getTableName());
                        created++;

                    } catch (Exception e) {
                        logger.error("│ ✗ Failed: {}d_S{}: {}",
                            dimension, String.format("%03d", i), e.getMessage());
                    }
                }

            } catch (Exception e) {
                logger.error("│ ✗ Failed dimension {}: {}", dimStr, e.getMessage());
            }
        }

        logger.info("├────────────────────────────────────────────────────");
        logger.info("│ Created: {} shards", created);
        logger.info("│ Skipped: {} shards (already existed)", skipped);
        logger.info("└────────────────────────────────────────────────────");
    }

    /**
     * Get or create appropriate shard for a document
     * NOTE: No business unit parameter - sequential sharding only uses dimension
     *
     * @param dimension Embedding dimension (1024, 1536, 3072)
     * @return Shard information
     */
    public ShardInfo getOrCreateShard(int dimension) {
        if (!shardingEnabled) {
            throw new IllegalStateException(
                "Sharding is not enabled. Set dela.sharding.enabled=true in dela.properties"
            );
        }

        // Use dimension-level lock to prevent race conditions
        Object lock = dimensionLocks.computeIfAbsent(dimension, k -> new Object());

        synchronized (lock) {
            // Find current active shard with capacity
            ShardInfo shard = findActiveShardWithCapacity(dimension);

            if (shard != null) {
                logger.debug("Using existing shard: {} (capacity: {}/{})",
                    shard.getTableName(),
                    shard.getCurrentCount(),
                    shard.getMaxElements()
                );
                return shard;
            }

            // No shard with capacity - need to create new one
            if (autoCreateShards) {
                int nextSequence = getNextShardSequence(dimension);

                logger.info("No shard with capacity for {}d, creating S{}",
                    dimension, String.format("%03d", nextSequence));

                return createNewShard(dimension, nextSequence);
            } else {
                throw new IllegalStateException(
                    String.format("No shard available for dimension=%d and auto-create is disabled", dimension)
                );
            }
        }
    }

    /**
     * Find active shard with available capacity
     */
    private ShardInfo findActiveShardWithCapacity(int dimension) {
        String sql = """
            SELECT shard_id, table_name, dimension, shard_sequence,
                   current_count, max_elements, status, index_file_path,
                   created_date, last_indexed_date, shard_strategy
            FROM dela_vector_shards
            WHERE dimension = ? AND status = 'active' AND current_count < max_elements
            ORDER BY shard_sequence ASC
            LIMIT 1
            """;

        try {
            return jdbcTemplate.queryForObject(sql, shardInfoRowMapper, dimension);
        } catch (EmptyResultDataAccessException e) {
            return null;
        }
    }

    /**
     * Get next shard sequence number for a dimension
     */
    private int getNextShardSequence(int dimension) {
        String sql = """
            SELECT COALESCE(MAX(shard_sequence), 0) + 1
            FROM dela_vector_shards
            WHERE dimension = ?
            """;

        Integer seq = jdbcTemplate.queryForObject(sql, Integer.class, dimension);
        return seq != null ? seq : 1;
    }

    /**
     * Check if shard exists
     */
    private boolean shardExists(int dimension, int sequence) {
        String sql = """
            SELECT COUNT(*) FROM dela_vector_shards
            WHERE dimension = ? AND shard_sequence = ?
            """;

        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, dimension, sequence);
        return count != null && count > 0;
    }

    /**
     * Create a new shard
     */
    @Transactional
    private ShardInfo createNewShard(int dimension, int sequence) {
        // Generate shard ID and table name (NO business unit!)
        String shardId = String.format("%dd_S%03d", dimension, sequence);
        String tableName = String.format("dela_embeddings_%dd_S%03d", dimension, sequence);

        logger.info("┌────────────────────────────────────────────────────");
        logger.info("│ Creating New Shard");
        logger.info("├────────────────────────────────────────────────────");
        logger.info("│ Shard ID:      {}", shardId);
        logger.info("│ Table Name:    {}", tableName);
        logger.info("│ Dimension:     {}d", dimension);
        logger.info("│ Sequence:      {}", sequence);
        logger.info("│ Max Elements:  {:,}", maxElementsPerShard);
        logger.info("│ Strategy:      {}", shardStrategy);
        logger.info("└────────────────────────────────────────────────────");

        // Create physical table via Python
        boolean created = pythonVectorService.createShardedTable(
            tableName, dimension, maxElementsPerShard
        );

        if (!created) {
            throw new RuntimeException(
                String.format("Failed to create shard table: %s", tableName)
            );
        }

        // Get index file path
        String indexFilePath = pythonVectorService.getIndexFilePath(tableName, dimension);

        // Register shard in metadata table
        String insertSql = """
            INSERT INTO dela_vector_shards
            (shard_id, table_name, dimension, shard_sequence, shard_strategy,
             max_elements, current_count, status, index_file_path, created_date)
            VALUES (?, ?, ?, ?, ?, ?, 0, 'active', ?, CURRENT_TIMESTAMP)
            """;

        jdbcTemplate.update(insertSql,
            shardId, tableName, dimension, sequence,
            shardStrategy, maxElementsPerShard, indexFilePath
        );

        logger.info("✓ Shard created and registered: {}", shardId);

        return new ShardInfo(shardId, tableName, dimension, null,
            0, maxElementsPerShard, "active", indexFilePath,
            new java.util.Date(), null, shardStrategy);
    }

    /**
     * Get all active shards for a dimension (for searching)
     */
    public List<ShardInfo> getAllActiveShards(int dimension) {
        String sql = """
            SELECT shard_id, table_name, dimension, shard_sequence,
                   current_count, max_elements, status, index_file_path,
                   created_date, last_indexed_date, shard_strategy
            FROM dela_vector_shards
            WHERE dimension = ? AND status = 'active'
            ORDER BY shard_sequence ASC
            """;

        return jdbcTemplate.query(sql, shardInfoRowMapper, dimension);
    }

    /**
     * Get all shards (including full) for a dimension
     */
    public List<ShardInfo> getAllShards(int dimension) {
        String sql = """
            SELECT shard_id, table_name, dimension, shard_sequence,
                   current_count, max_elements, status, index_file_path,
                   created_date, last_indexed_date, shard_strategy
            FROM dela_vector_shards
            WHERE dimension = ?
            ORDER BY shard_sequence ASC
            """;

        return jdbcTemplate.query(sql, shardInfoRowMapper, dimension);
    }

    /**
     * Increment shard count after successful insertion
     */
    public void incrementShardCount(String shardId, int count) {
        String sql = """
            UPDATE dela_vector_shards
            SET current_count = current_count + ?,
                last_indexed_date = CURRENT_TIMESTAMP
            WHERE shard_id = ?
            """;

        int updated = jdbcTemplate.update(sql, count, shardId);

        if (updated == 0) {
            logger.warn("Failed to increment count for shard: {} (not found)", shardId);
        } else {
            logger.debug("Incremented shard {} count by {}", shardId, count);

            // Check if shard reached capacity
            checkAndMarkShardFull(shardId);
        }
    }

    /**
     * Check if shard reached capacity and mark as full
     */
    private void checkAndMarkShardFull(String shardId) {
        String sql = """
            UPDATE dela_vector_shards
            SET status = 'full'
            WHERE shard_id = ? AND current_count >= max_elements AND status = 'active'
            """;

        int updated = jdbcTemplate.update(sql, shardId);

        if (updated > 0) {
            logger.info("✓ Marked shard {} as FULL (reached capacity)", shardId);
        }
    }

    /**
     * Get shard statistics
     */
    public Map<String, Object> getShardStatistics() {
        String sql = """
            SELECT
                COUNT(*) as total_shards,
                SUM(current_count) as total_vectors,
                COUNT(CASE WHEN status = 'active' THEN 1 END) as active_shards,
                COUNT(CASE WHEN status = 'full' THEN 1 END) as full_shards,
                COUNT(CASE WHEN status = 'archived' THEN 1 END) as archived_shards,
                COUNT(DISTINCT dimension) as dimensions
            FROM dela_vector_shards
            """;

        try {
            return jdbcTemplate.queryForMap(sql);
        } catch (Exception e) {
            logger.warn("Could not retrieve shard statistics: {}", e.getMessage());
            return new HashMap<>();
        }
    }

    /**
     * Display shard statistics on startup
     */
    private void displayShardStatistics() {
        try {
            Map<String, Object> stats = getShardStatistics();

            if (stats.isEmpty() || ((Number) stats.getOrDefault("total_shards", 0)).intValue() == 0) {
                logger.info("No existing shards found (fresh installation)");
                return;
            }

            logger.info("Current Shard Statistics:");
            logger.info("  Total shards:     {}", stats.getOrDefault("total_shards", 0));
            logger.info("  Active shards:    {}", stats.getOrDefault("active_shards", 0));
            logger.info("  Full shards:      {}", stats.getOrDefault("full_shards", 0));
            logger.info("  Archived shards:  {}", stats.getOrDefault("archived_shards", 0));
            logger.info("  Total vectors:    {:,}", ((Number) stats.getOrDefault("total_vectors", 0)).longValue());
            logger.info("  Dimensions:       {}", stats.getOrDefault("dimensions", 0));

        } catch (Exception e) {
            logger.debug("Shard statistics not available: {}", e.getMessage());
        }
    }

    /**
     * Ensure sharding tables exist (idempotent).
     * Promoted to public so DMSVectorSyncJobListener.beforeJob() can call it
     * when the startup init() was skipped due to G_SETUP being unavailable.
     */
    public void ensureShardingTablesExist() {
        try {
            // Check if dela_vector_shards table exists
            String checkTableSql = """
                SELECT name FROM sqlite_master
                WHERE type='table' AND name='dela_vector_shards'
                """;

            List<String> tables = jdbcTemplate.queryForList(checkTableSql, String.class);

            if (tables.isEmpty()) {
                logger.warn("╔═══════════════════════════════════════════════════════════════╗");
                logger.warn("║  DELA Sharding Tables Not Found - Auto-Initializing          ║");
                logger.warn("╚═══════════════════════════════════════════════════════════════╝");
                logger.info("Creating dela_vector_shards table and indexes...");

                // Create sharding infrastructure automatically
                createShardingInfrastructure();

                logger.info("✅ Sharding infrastructure created successfully");
            } else {
                logger.info("✓ Sharding infrastructure verified (dela_vector_shards exists)");
            }

            // Check if dela_document_chunks has shard columns
            ensureChunkShardColumns();

        } catch (Exception e) {
            logger.error("Failed to initialize sharding infrastructure: {}", e.getMessage());
            throw new RuntimeException("Sharding infrastructure initialization failed", e);
        }
    }

    /**
     * Create sharding infrastructure (idempotent)
     * Creates dela_vector_shards table, indexes, and views
     */
    private void createShardingInfrastructure() {
        try {
            logger.info("Creating dela_vector_shards table...");

            // Create main sharding metadata table
            jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS dela_vector_shards (
                    shard_id TEXT PRIMARY KEY,
                    table_name TEXT UNIQUE NOT NULL,
                    dimension INTEGER NOT NULL,
                    shard_sequence INTEGER NOT NULL,
                    shard_strategy TEXT NOT NULL,
                    max_elements INTEGER NOT NULL,
                    current_count INTEGER DEFAULT 0,
                    status TEXT DEFAULT 'active',
                    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    last_indexed_date TIMESTAMP,
                    index_file_path TEXT,
                    metadata TEXT
                )
                """);
            logger.info("  ✓ dela_vector_shards table created");

            // Create performance indexes
            logger.info("Creating sharding indexes...");

            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_vector_shards_dim_seq " +
                "ON dela_vector_shards(dimension, shard_sequence)"
            );

            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_vector_shards_status " +
                "ON dela_vector_shards(status)"
            );

            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_vector_shards_capacity " +
                "ON dela_vector_shards(dimension, status, current_count, shard_sequence)"
            );

            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_vector_shards_created " +
                "ON dela_vector_shards(dimension, created_date)"
            );

            logger.info("  ✓ Sharding indexes created");

            // Create monitoring views
            logger.info("Creating monitoring views...");

            // Shard statistics view
            jdbcTemplate.execute("""
                CREATE VIEW IF NOT EXISTS v_shard_statistics AS
                SELECT
                    dimension,
                    COUNT(*) as shard_count,
                    SUM(current_count) as total_vectors,
                    SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_shards,
                    SUM(CASE WHEN status = 'full' THEN 1 ELSE 0 END) as full_shards,
                    SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) as archived_shards,
                    AVG(CAST(current_count AS REAL) / max_elements) * 100 as avg_fill_percentage,
                    MIN(created_date) as oldest_shard_date,
                    MAX(last_indexed_date) as most_recent_index_date
                FROM dela_vector_shards
                GROUP BY dimension
                """);

            // Capacity monitoring view
            jdbcTemplate.execute("""
                CREATE VIEW IF NOT EXISTS v_shard_capacity_alerts AS
                SELECT
                    shard_id,
                    table_name,
                    dimension,
                    shard_sequence,
                    current_count,
                    max_elements,
                    CAST(current_count AS REAL) / max_elements * 100 as fill_percentage,
                    max_elements - current_count as remaining_capacity,
                    CASE
                        WHEN current_count >= max_elements THEN 'FULL'
                        WHEN CAST(current_count AS REAL) / max_elements >= 0.9 THEN 'WARNING'
                        WHEN CAST(current_count AS REAL) / max_elements >= 0.8 THEN 'NOTICE'
                        ELSE 'OK'
                    END as capacity_status
                FROM dela_vector_shards
                WHERE status = 'active'
                ORDER BY fill_percentage DESC
                """);

            logger.info("  ✓ Monitoring views created");

            logger.info("✅ Sharding infrastructure initialization complete");

        } catch (Exception e) {
            logger.error("Failed to create sharding infrastructure", e);
            throw new RuntimeException("Sharding infrastructure creation failed: " + e.getMessage(), e);
        }
    }

    /**
     * Ensure dela_document_chunks has shard columns (idempotent)
     */
    private void ensureChunkShardColumns() {
        try {
            // Check if columns exist
            String checkColSql = "PRAGMA table_info(dela_document_chunks)";
            List<Map<String, Object>> columns = jdbcTemplate.queryForList(checkColSql);

            boolean hasShardId = columns.stream()
                .anyMatch(col -> "shard_id".equals(col.get("name")));
            boolean hasShardTableName = columns.stream()
                .anyMatch(col -> "shard_table_name".equals(col.get("name")));

            if (!hasShardId) {
                logger.info("Adding shard_id column to dela_document_chunks...");
                jdbcTemplate.execute("ALTER TABLE dela_document_chunks ADD COLUMN shard_id TEXT");
            }

            if (!hasShardTableName) {
                logger.info("Adding shard_table_name column to dela_document_chunks...");
                jdbcTemplate.execute("ALTER TABLE dela_document_chunks ADD COLUMN shard_table_name TEXT");
            }

            // Create indexes if they don't exist
            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_chunks_shard ON dela_document_chunks(shard_id)"
            );
            jdbcTemplate.execute(
                "CREATE INDEX IF NOT EXISTS idx_chunks_shard_table ON dela_document_chunks(shard_table_name)"
            );

        } catch (Exception e) {
            logger.error("Failed to add shard columns to dela_document_chunks: {}", e.getMessage());
        }
    }

    /**
     * Check if sharding is enabled
     */
    public boolean isShardingEnabled() {
        return shardingEnabled;
    }

    // RowMapper for ShardInfo
    private final RowMapper<ShardInfo> shardInfoRowMapper = new RowMapper<ShardInfo>() {
        @Override
        public ShardInfo mapRow(ResultSet rs, int rowNum) throws SQLException {
            return new ShardInfo(
                rs.getString("shard_id"),
                rs.getString("table_name"),
                rs.getInt("dimension"),
                null,  // No business unit in sequential sharding
                rs.getInt("current_count"),
                rs.getInt("max_elements"),
                rs.getString("status"),
                rs.getString("index_file_path"),
                rs.getTimestamp("created_date"),
                rs.getTimestamp("last_indexed_date"),
                rs.getString("shard_strategy")
            );
        }
    };
}
