package com.tiptech.dela.repository;

import com.tiptech.dela.model.DelaUserContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.KeyHolder;

import javax.sql.DataSource;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * DelaSQLiteRepository - SQLite Database Operations for Dela
 * Handles all SQLite database operations including:
 * - Document metadata storage
 * - Full-text search (FTS5)
 * - Indexing status tracking
 * - Query audit logging
 *
 * Implements PBI 2491346: SQLite Database Schema and Core Services
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaSQLiteRepository {

    private static final Logger logger = LogManager.getLogger(DelaSQLiteRepository.class);

    private JdbcTemplate jdbcTemplate;
    private volatile boolean vectorExtensionLoaded = false;
    private volatile String extensionPath; // Path to the loaded vectorlite extension
    private final Object rowidLock = new Object(); // Lock for rowid generation

    // Python Vector Service - bypasses Java/JNI crash on Windows
    private com.tiptech.dela.service.PythonVectorService pythonVectorService;

    // Shard Manager - manages multi-table sharding for scalability
    private com.tiptech.dela.service.DelaShardManager shardManager;

    // ============================================
    // MULTI-DIMENSION HNSW SUPPORT (v2.0.0)
    // ============================================
    // Maps embedding dimensions to their corresponding HNSW table names
    // Populated from dela.properties configuration during initialization
    private final Map<Integer, String> dimensionTables = new HashMap<>();

    // Configuration for supported dimensions (will be injected from DelaConfiguration)
    private List<Integer> supportedDimensions = new ArrayList<>();

    // DelaConfiguration reference (for reading dimension config)
    private com.tiptech.dela.config.DelaConfiguration delaConfiguration;

    // GSetupDAO reference (for checking DELA_ENABLED in G_SETUP)
    private com.tiptech.tipqadatamodel.dao.GSetupDAO gSetupDAO;

    /**
     * Set DelaConfiguration (injected by Spring)
     * This must be called before setDataSource()
     */
    public void setDelaConfiguration(com.tiptech.dela.config.DelaConfiguration delaConfiguration) {
        this.delaConfiguration = delaConfiguration;
        initializeDimensionMapping();
    }

    /**
     * Set GSetupDAO (injected by Spring)
     */
    public void setGSetupDAO(com.tiptech.tipqadatamodel.dao.GSetupDAO gSetupDAO) {
        this.gSetupDAO = gSetupDAO;
    }

    /**
     * Set DelaShardManager (injected by Spring)
     */
    public void setShardManager(com.tiptech.dela.service.DelaShardManager shardManager) {
        this.shardManager = shardManager;
    }

    /**
     * Initialize dimension mapping from configuration
     * Parses dela.sqlite.vector.supported.dimensions property (comma-separated)
     */
    private void initializeDimensionMapping() {
        if (delaConfiguration == null) {
            System.out.println("⚠️ WARNING: DelaConfiguration not injected, using default dimensions: 256,512,1024,1536");
            // PHASE 3: Removed 3072d support (12x slower than 256d)
            supportedDimensions.add(256);
            supportedDimensions.add(512);
            supportedDimensions.add(1024);
            supportedDimensions.add(1536);
        } else {
            String dimensionsConfig = delaConfiguration.getSqliteVectorSupportedDimensions();
            if (dimensionsConfig == null || dimensionsConfig.trim().isEmpty()) {
                System.out.println("⚠️ WARNING: dela.sqlite.vector.supported.dimensions not configured, using defaults: 256,512,1024,1536");
                supportedDimensions.add(256);
                supportedDimensions.add(512);
                supportedDimensions.add(1024);
                supportedDimensions.add(1536);
            } else {
                // Parse comma-separated dimensions
                String[] dims = dimensionsConfig.split(",");
                for (String dim : dims) {
                    try {
                        int dimension = Integer.parseInt(dim.trim());

                        // PHASE 3: Reject 3072d with helpful error message
                        if (dimension == 3072) {
                            System.out.println("❌ ERROR: 3072d is no longer supported (removed in Phase 3)");
                            System.out.println("   Migration options:");
                            System.out.println("   1. Use text-embedding-3-large with dimensions=1536 (2x faster, same model)");
                            System.out.println("   2. Use amazon.titan-embed-text-v2 (256d, 12x faster)");
                            System.out.println("   3. Re-index documents with new dimension");
                            continue;  // Skip adding 3072d
                        }

                        // Validate dimension is supported
                        if (dimension == 256 || dimension == 512 || dimension == 1024 || dimension == 1536) {
                            supportedDimensions.add(dimension);
                        } else {
                            System.out.println("⚠️ WARNING: Unsupported dimension value: " + dim +
                                ". Supported: 256,512,1024,1536");
                        }
                    } catch (NumberFormatException e) {
                        System.out.println("⚠️ WARNING: Invalid dimension value: " + dim);
                    }
                }
                System.out.println("✓ Loaded supported dimensions from config: " + supportedDimensions);
            }
        }

        // Build dimension-to-table mapping
        for (Integer dimension : supportedDimensions) {
            String tableName = "dela_embeddings_" + dimension + "d";
            dimensionTables.put(dimension, tableName);

            // Add performance notes (Phase 3: 3072d removed)
            String perfNote = "";
            if (dimension == 256) perfNote = " (fastest - recommended)";
            else if (dimension == 512) perfNote = " (very fast)";
            else if (dimension == 1024) perfNote = " (fast)";
            else if (dimension == 1536) perfNote = " (moderate)";

            System.out.println("  - " + dimension + "d → " + tableName + perfNote);
        }
    }

    /**
     * Set Python Vector Service (injected by Spring via dela-context.xml).
     * Must NOT be instantiated with {@code new} — Spring must manage this bean so
     * that {@code @PostConstruct} runs and all {@code @Value} fields are populated.
     */
    public void setPythonVectorService(com.tiptech.dela.service.PythonVectorService pythonVectorService) {
        this.pythonVectorService = pythonVectorService;
    }

    /**
     * Store the DataSource and build the JdbcTemplate.
     * Schema initialization is deferred to {@link #init()} so that all Spring
     * properties (pythonVectorService, shardManager, delaConfiguration) are
     * guaranteed to be injected before the first database operation is attempted.
     */
    public void setDataSource(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
    }

    /**
     * Spring init-method — called by the container after ALL properties have been set.
     * Runs the SQLite schema initialization with retry logic for SQLITE_BUSY errors.
     * Declared as init-method="init" in dela-context.xml on the delaSQLiteRepository bean.
     */
    public void init() {
        if (Boolean.FALSE.equals(delaConfiguration.getDelaEnabled())) {
            System.out.println("DELA is disabled (dela.enabled=false) — skipping database initialization");
            return;
        }
        try {
            com.tiptech.tipqadatamodel.domain.GSetup gSetup =
                gSetupDAO.getGSetup(com.tiptech.tipqadatamodel.util.TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup == null || !Integer.valueOf(1).equals(gSetup.getDelaEnabled())) {
                System.out.println("DELA is disabled in G_SETUP (DELA_ENABLED=0) — skipping database initialization");
                return;
            }
        } catch (Exception e) {
            System.out.println("Could not read G_SETUP at startup — skipping database initialization: " + e.getMessage());
            return;
        }
        // Retry initialization up to 3 times with 2 second delay
        int maxAttempts = 3;
        int attempt = 1;
        boolean initialized = false;

        while (attempt <= maxAttempts && !initialized) {
            try {
                System.out.println("Attempting to initialize Dela database schema (attempt " + attempt + "/" + maxAttempts + ")...");
                initializeSchema();
                initialized = true;
                System.out.println("✅ Dela database schema initialized successfully");
            } catch (Exception e) {
                if (e.getMessage() != null && e.getMessage().contains("SQLITE_BUSY")) {
                    System.err.println("⚠️ Database locked (SQLITE_BUSY), waiting 2 seconds before retry...");
                    try {
                        Thread.sleep(2000);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        throw new RuntimeException("Interrupted while waiting to retry database initialization", ie);
                    }
                    attempt++;
                    if (attempt > maxAttempts) {
                        throw new RuntimeException("Failed to initialize Dela database schema after " + maxAttempts + " attempts - database is locked. Please stop all Tomcat instances and delete WAL/SHM files.", e);
                    }
                } else {
                    // Different error, don't retry
                    throw new RuntimeException("Failed to initialize Dela database schema", e);
                }
            }
        }
    }

    /**
     * Ensure the SQLite schema exists before a batch job begins.
     * Called from DMSVectorSyncJobListener.beforeJob() to self-heal when the startup
     * init() was skipped (e.g. G_SETUP unreachable at Tomcat startup with a fresh dela.db).
     * Uses CREATE TABLE IF NOT EXISTS throughout so it is fully idempotent.
     */
    public void ensureSchemaInitialized() {
        try {
            List<String> tables = jdbcTemplate.queryForList(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='dela_documents'",
                String.class);
            if (tables.isEmpty()) {
                logger.warn("dela_documents table missing — schema was not initialized at startup. Initializing now...");
                initializeSchema();
                logger.info("✓ SQLite schema bootstrapped successfully by beforeJob()");
            }
        } catch (Exception e) {
            logger.error("Failed to bootstrap SQLite schema in beforeJob(): {}", e.getMessage(), e);
            throw new RuntimeException("SQLite schema bootstrap failed", e);
        }
    }

    /**
     * Initialize database schema if not exists
     */
    private void initializeSchema() {
        try {
            System.out.println("Initializing Dela SQLite schema...");

            // Enable WAL mode: allows concurrent reads during batch writes (no read/write blocking)
            jdbcTemplate.execute("PRAGMA journal_mode=WAL");

            // Wait up to 5s on a locked write before throwing SQLITE_BUSY
            // Prevents conversation INSERTs from failing when batch job is writing concurrently
            jdbcTemplate.execute("PRAGMA busy_timeout=5000");

            // Load sqlite-vec extension for vector operations
            loadVectorExtension();

            // Create documents metadata table
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_documents (" +
                "  dmsn TEXT NOT NULL," +
                "  business_unit TEXT NOT NULL," +
                "  dept_number TEXT," +
                "  dm_status TEXT," +
                "  file_name TEXT," +
                "  file_type TEXT," +
                "  document_title TEXT," +
                "  revision_number TEXT," +
                "  document_path TEXT," +
                "  content_type TEXT," +
                "  file_size_bytes INTEGER," +
                "  chunk_count INTEGER DEFAULT 0," +
                "  indexed_date TIMESTAMP," +
                "  last_modified TIMESTAMP," +
                "  indexing_status TEXT DEFAULT 'pending'," +
                "  indexing_error TEXT," +
                "  project_code TEXT," +
                "  part_numbers TEXT," +
                "  dm_type_code TEXT," +
                "  superseded CHAR(1) DEFAULT 'N'," +
                "  program_code VARCHAR(50)," +
                "  PRIMARY KEY (dmsn, business_unit)," +
                "  CONSTRAINT valid_status CHECK (dm_status IN ('R', 'A', 'D', 'V'))" +
                ")"
            );

            // Migrate existing deployments: add columns that were added after initial schema creation.
            // ALTER TABLE ADD COLUMN is a no-op-safe migration — catch and ignore if column already exists.
            try {
                jdbcTemplate.execute("ALTER TABLE dela_documents ADD COLUMN project_code TEXT");
                logger.info("✓ Migration: added project_code column to dela_documents");
            } catch (Exception e) {
                logger.debug("project_code column already exists in dela_documents (migration skipped)");
            }
            try {
                jdbcTemplate.execute("ALTER TABLE dela_documents ADD COLUMN part_numbers TEXT");
                logger.info("✓ Migration: added part_numbers column to dela_documents");
            } catch (Exception e) {
                logger.debug("part_numbers column already exists in dela_documents (migration skipped)");
            }
            try {
                jdbcTemplate.execute("ALTER TABLE dela_documents ADD COLUMN dm_type_code TEXT");
                logger.info("✓ Migration: added dm_type_code column to dela_documents");
            } catch (Exception e) {
                logger.debug("dm_type_code column already exists in dela_documents (migration skipped)");
            }
            try {
                jdbcTemplate.execute("ALTER TABLE dela_documents ADD COLUMN superseded CHAR(1) DEFAULT 'N'");
                logger.info("✓ Migration: added superseded column to dela_documents");
            } catch (Exception e) {
                logger.debug("superseded column already exists in dela_documents (migration skipped)");
            }
            try {
                jdbcTemplate.execute("ALTER TABLE dela_documents ADD COLUMN program_code VARCHAR(50)");
                logger.info("✓ Migration: added program_code column to dela_documents");
            } catch (Exception e) {
                logger.debug("program_code column already exists in dela_documents (migration skipped)");
            }
            try {
                jdbcTemplate.execute("ALTER TABLE dela_document_chunks ADD COLUMN business_unit TEXT");
                logger.info("✓ Migration: added business_unit column to dela_document_chunks");
            } catch (Exception e) {
                logger.debug("business_unit column already exists in dela_document_chunks (migration skipped)");
            }

            // Create FTS5 full-text search table
            jdbcTemplate.execute(
                "CREATE VIRTUAL TABLE IF NOT EXISTS dela_documents_fts USING fts5(" +
                "  dmsn UNINDEXED," +
                "  document_title," +
                "  file_name," +
                "  document_content," +
                "  tokenize = 'porter unicode61'" +
                ")"
            );

            // Create document chunks table
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_document_chunks (" +
                "  chunk_id TEXT PRIMARY KEY," +
                "  dmsn TEXT NOT NULL," +
                "  chunk_index INTEGER NOT NULL," +
                "  chunk_text TEXT NOT NULL," +
                "  chunk_tokens INTEGER," +
                "  vector_id TEXT," +
                "  business_unit TEXT," +
                "  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP," +
                "  FOREIGN KEY (dmsn) REFERENCES dela_documents(dmsn) ON DELETE CASCADE" +
                ")"
            );

            // Create query audit log table
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_query_log (" +
                "  query_id INTEGER PRIMARY KEY AUTOINCREMENT," +
                "  login_id TEXT NOT NULL," +
                "  business_unit TEXT," +
                "  dept_number TEXT," +
                "  query_text TEXT NOT NULL," +
                "  result_count INTEGER," +
                "  processing_time_ms INTEGER," +
                "  session_id TEXT," +
                "  query_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP" +
                ")"
            );

            // Create indexes
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_documents_business_unit ON dela_documents(business_unit)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_documents_dept ON dela_documents(dept_number)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_documents_status ON dela_documents(dm_status)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_chunks_dmsn ON dela_document_chunks(dmsn)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_query_log_user ON dela_query_log(login_id)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_query_log_timestamp ON dela_query_log(query_timestamp)");

            // Create sequence table for generating rowids for vector embeddings
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_embedding_sequence (" +
                "  id INTEGER PRIMARY KEY CHECK (id = 1), " +
                "  next_rowid INTEGER NOT NULL DEFAULT 1" +
                ")"
            );
            // Initialize with default value if not exists
            jdbcTemplate.execute(
                "INSERT OR IGNORE INTO dela_embedding_sequence (id, next_rowid) VALUES (1, 1)"
            );
            System.out.println("✓ Embedding sequence table initialized");

            // Create conversation history tables
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_conversations (" +
                "  conversation_id TEXT PRIMARY KEY," +
                "  user_login_id TEXT NOT NULL," +
                "  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP," +
                "  last_message_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP," +
                "  title TEXT," +
                "  is_active INTEGER DEFAULT 1" +
                ")"
            );

            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_messages (" +
                "  message_id INTEGER PRIMARY KEY AUTOINCREMENT," +
                "  conversation_id TEXT NOT NULL," +
                "  user_login_id TEXT NOT NULL," +
                "  role TEXT NOT NULL," +
                "  content TEXT NOT NULL," +
                "  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP," +
                "  token_count INTEGER," +
                "  metadata TEXT," +
                "  FOREIGN KEY (conversation_id) REFERENCES dela_conversations(conversation_id) ON DELETE CASCADE," +
                "  CHECK (role IN ('system', 'user', 'assistant'))" +
                ")"
            );

            // Create indexes for conversation history
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_dela_conv_user ON dela_conversations(user_login_id, last_message_at DESC)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_dela_messages_conv ON dela_messages(conversation_id, created_at ASC)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_dela_messages_user ON dela_messages(user_login_id)");

            System.out.println("✓ Conversation history tables initialized");

            // Create vector tables — try Java-side DLL first, fall back to Python
            if (vectorExtensionLoaded) {
                System.out.println("✅ Vector extension is loaded, creating vector tables...");
                createVectorTables();
                System.out.println("✅ Vector tables created successfully");
            } else {
                System.out.println("⚠️ Java-side vectorlite.dll not available — falling back to Python for vector table creation");
                if (pythonVectorService != null) {
                    for (Map.Entry<Integer, String> entry : dimensionTables.entrySet()) {
                        int dimension = entry.getKey();
                        String tableName = entry.getValue();
                        System.out.println("  Creating vector table via Python: " + tableName + " (" + dimension + "d)");
                        boolean success = pythonVectorService.initializeDatabaseWithDimension(tableName, dimension);
                        if (success) {
                            System.out.println("  ✅ Python created vector table: " + tableName);
                        } else {
                            System.out.println("  ❌ Python failed to create vector table: " + tableName);
                        }
                    }
                } else {
                    System.out.println("⚠️ PythonVectorService not available — vector search will NOT be available!");
                }
            }

            System.out.println("Dela SQLite schema initialized successfully");

        } catch (Exception e) {
            System.out.println("Failed to initialize SQLite schema");
            e.printStackTrace(System.out);
            throw new RuntimeException("Failed to initialize Dela database schema", e);
        }
    }

    /**
     * Save or update document metadata
     */
    public void saveDocumentMetadata(String dmsn, Map<String, Object> metadata, int chunkCount) {
        try {
            String sql = "INSERT OR REPLACE INTO dela_documents " +
                "(dmsn, business_unit, dept_number, dm_status, file_name, file_type, " +
                "document_title, revision_number, document_path, content_type, chunk_count, " +
                "project_code, part_numbers, dm_type_code, superseded, program_code, " +
                "indexed_date, last_modified, indexing_status) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'completed')";
            //    1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16

            jdbcTemplate.update(sql,
                dmsn,                              // 1
                metadata.get("businessUnit"),      // 2
                metadata.get("deptNumber"),        // 3
                metadata.get("dm_status"),         // 4
                metadata.get("fileName"),          // 5
                metadata.get("fileType"),          // 6
                metadata.get("documentTitle"),     // 7
                metadata.get("revisionNumber"),    // 8
                metadata.get("documentPath"),      // 9
                metadata.get("contentType"),       // 10
                chunkCount,                        // 11
                metadata.get("projectCode"),       // 12 JMW-0001.05: project code access control
                metadata.get("part_numbers"),      // 13 JMW-0002: associated part numbers for export control
                metadata.get("dmTypeCode"),        // 14 JMW-0005/0003: dm type code for DmType cache lookup
                metadata.get("superseded"),        // 15 JMW-0005: superseded flag
                metadata.get("program_code")       // 16 JMW-0004: program code access control
            );

            logger.debug("Saved document metadata for DMSN: {}", dmsn);

        } catch (Exception e) {
            logger.error("Failed to save document metadata for DMSN: {}", dmsn, e);
            throw new RuntimeException("Failed to save document metadata", e);
        }
    }

    /**
     * Mark document indexing as failed
     */
    public void markDocumentAsFailed(String dmsn, String errorMessage) {
        try {
            String sql = "UPDATE dela_documents SET indexing_status = 'failed', " +
                "indexing_error = ? WHERE dmsn = ?";

            jdbcTemplate.update(sql, errorMessage, dmsn);
            logger.warn("Marked document as failed: {} - {}", dmsn, errorMessage);

        } catch (Exception e) {
            logger.error("Failed to update document status for DMSN: {}", dmsn, e);
        }
    }

    /**
     * Return all documents currently indexed in dela with REL status (dm_status = 'R').
     *
     * Used by ObsoleteCleanupTasklet to identify candidates for cross-checking
     * against TIP DB. Each entry is a (dmsn, businessUnit) pair.
     *
     * @return List of maps with keys "dmsn" and "businessUnit"
     */
    public List<Map<String, String>> getIndexedRelDocuments() {
        try {
            return jdbcTemplate.query(
                "SELECT dmsn, business_unit FROM dela_documents WHERE dm_status = 'R' ORDER BY dmsn",
                (rs, rowNum) -> {
                    Map<String, String> row = new HashMap<>();
                    row.put("dmsn", rs.getString("dmsn"));
                    row.put("businessUnit", rs.getString("business_unit"));
                    return row;
                });
        } catch (Exception e) {
            logger.error("Failed to query indexed REL documents", e);
            return new ArrayList<>();
        }
    }

    /**
     * Delete a specific (DMSN, BUSINESS_UNIT) row from dela_documents.
     * If no BU rows remain for that DMSN after deletion, also purges
     * dela_document_chunks and dela_documents_fts (keyed by DMSN only).
     * Called by ObsoleteCleanupTasklet for per-BU obsolete purge.
     */
    public void deleteDocumentForBu(String dmsn, String businessUnit) {
        try {
            jdbcTemplate.update(
                "DELETE FROM dela_documents WHERE dmsn = ? AND business_unit = ?",
                dmsn, businessUnit);

            Integer remaining = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_documents WHERE dmsn = ?",
                Integer.class, dmsn);

            if (remaining == null || remaining == 0) {
                jdbcTemplate.update("DELETE FROM dela_documents_fts WHERE dmsn = ?", dmsn);
                jdbcTemplate.update("DELETE FROM dela_document_chunks WHERE dmsn = ?", dmsn);
                logger.info("Deleted shared data (chunks, FTS) for DMSN={} — no BU rows remain", dmsn);
            }

            logger.info("Deleted dela_documents row for DMSN={} BU={}", dmsn, businessUnit);

        } catch (Exception e) {
            logger.error("Failed to delete document DMSN={} BU={}", dmsn, businessUnit, e);
            throw new RuntimeException("Failed to delete document for BU", e);
        }
    }

    /**
     * Update dm_status for a specific (DMSN, BUSINESS_UNIT) row in dela_documents.
     * Called by ObsoleteCleanupTasklet to mark OBS documents as 'V' so that
     * DelaPermissionFilterService can apply alwViewObsDoc filtering at query time.
     *
     * @param dmsn         Document serial number
     * @param businessUnit Business unit
     * @param status       New dm_status value (e.g. 'V' for OBS/VD)
     */
    public void updateDmStatusForBu(String dmsn, String businessUnit, String status) {
        try {
            jdbcTemplate.update(
                "UPDATE dela_documents SET dm_status = ? WHERE dmsn = ? AND business_unit = ?",
                status, dmsn, businessUnit);
            logger.info("Updated dm_status to '{}' for DMSN={} BU={}", status, dmsn, businessUnit);
        } catch (Exception e) {
            logger.error("Failed to update dm_status for DMSN={} BU={}", dmsn, businessUnit, e);
            throw new RuntimeException("Failed to update dm_status", e);
        }
    }

    /**
     * Delete document and all related data
     */
    public void deleteDocument(String dmsn) {
        try {
            // Delete from FTS
            jdbcTemplate.update("DELETE FROM dela_documents_fts WHERE dmsn = ?", dmsn);

            // Delete chunks (cascade will handle this, but explicit for safety)
            jdbcTemplate.update("DELETE FROM dela_document_chunks WHERE dmsn = ?", dmsn);

            // Delete metadata
            jdbcTemplate.update("DELETE FROM dela_documents WHERE dmsn = ?", dmsn);

            logger.info("Deleted document and all related data for DMSN: {}", dmsn);

        } catch (Exception e) {
            logger.error("Failed to delete document DMSN: {}", dmsn, e);
            throw new RuntimeException("Failed to delete document", e);
        }
    }

    /**
     * Full-text search using SQLite FTS5
     */
    public List<Map<String, Object>> fullTextSearch(String query, DelaUserContext userContext, int limit) {
        try {
            String sql = "SELECT d.dmsn, d.document_title, d.file_name, d.revision_number, " +
                "       fts.rank " +
                "FROM dela_documents_fts fts " +
                "INNER JOIN dela_documents d ON fts.dmsn = d.dmsn " +
                "WHERE dela_documents_fts MATCH ? " +
                "  AND d.business_unit = ? " +
                "  AND d.dm_status IN ('R', 'A') " +
                "ORDER BY fts.rank " +
                "LIMIT ?";

            List<Map<String, Object>> results = jdbcTemplate.query(sql,
                new RowMapper<Map<String, Object>>() {
                    @Override
                    public Map<String, Object> mapRow(ResultSet rs, int rowNum) throws SQLException {
                        Map<String, Object> row = new HashMap<>();
                        row.put("dmsn", rs.getString("dmsn"));
                        row.put("documentTitle", rs.getString("document_title"));
                        row.put("fileName", rs.getString("file_name"));
                        row.put("revisionNumber", rs.getString("revision_number"));
                        row.put("rank", rs.getDouble("rank"));
                        return row;
                    }
                },
                query,
                userContext.getBusinessUnit(),
                limit
            );

            logger.debug("Full-text search returned {} results for query: {}", results.size(), query);
            return results;

        } catch (Exception e) {
            logger.error("Full-text search failed for query: {}", query, e);
            return List.of();
        }
    }

    /**
     * Delete all chunks for a (DMSN, business unit) pair before re-indexing.
     * Called by DMSDocumentWriter before inserting fresh chunks so that
     * repeated re-indexing does not accumulate stale chunk rows.
     */
    public void deleteChunksForDocument(String dmsn, String businessUnit) {
        try {
            jdbcTemplate.update(
                "DELETE FROM dela_document_chunks WHERE dmsn = ? AND business_unit = ?",
                dmsn, businessUnit
            );
        } catch (Exception e) {
            logger.warn("Failed to delete existing chunks for DMSN={} BU={}: {}", dmsn, businessUnit, e.getMessage());
        }
    }

    /**
     * Save document chunk
     */
    public void saveDocumentChunk(String chunkId, String dmsn, int chunkIndex,
                                  String chunkText, int tokenCount, String vectorId, String businessUnit) {
        try {
            String sql = "INSERT OR REPLACE INTO dela_document_chunks " +
                    "(chunk_id, dmsn, chunk_index, chunk_text, chunk_tokens, vector_id, business_unit) " +
                    "VALUES (?, ?, ?, ?, ?, ?, ?)";

            jdbcTemplate.update(sql, chunkId, dmsn, chunkIndex, chunkText, tokenCount, vectorId, businessUnit);

        } catch (Exception e) {
            logger.error("Failed to save document chunk: {}", chunkId, e);
        }
    }

    /**
     * Direct part-number lookup against indexed document metadata.
     *
     * Vector search ranks short, template-shaped enrichment chunks like
     * "[Associated Part Numbers: ABC-123]" poorly against natural-language queries,
     * and embedding models can't reliably distinguish between similar alphanumeric
     * part identifiers. So PN-based queries (which JMW-0002 was designed to support)
     * frequently return zero hits even when the doc is indexed and the PN is linked.
     *
     * This method bypasses the vector path: given a list of PN-like tokens extracted
     * from the query, it scans the comma-separated part_numbers column and returns
     * matching documents directly. Comma-anchored LIKE prevents substring false
     * positives between PNs that share prefixes (e.g., "ABC-12" vs "ABC-123").
     *
     * The result is merged with the vector search results in
     * {@link com.tiptech.dela.service.DelaVectorSearchService} upstream of the
     * permission filter — so JMW-0001 through JMW-0006 still apply.
     *
     * @param pnTokens   case-sensitive PN tokens to look up; empty list returns empty result
     * @param businessUnit mandatory BU scope; matches the same isolation as vector search
     * @return up to {@code limit} SearchResult rows, each populated from dela_documents
     *         + chunk_index 0 from dela_document_chunks (for LLM context). Empty list on error.
     */
    public List<com.tiptech.dela.dto.SearchResult> findDocumentsByPartNumber(
            List<String> pnTokens, String businessUnit, int limit) {
        List<com.tiptech.dela.dto.SearchResult> results = new ArrayList<>();
        if (pnTokens == null || pnTokens.isEmpty() || businessUnit == null || businessUnit.trim().isEmpty()) {
            return results;
        }

        try {
            StringBuilder sql = new StringBuilder(
                "SELECT d.dmsn, d.business_unit, d.dm_status, d.file_name, d.document_title, " +
                "       d.document_path, d.dept_number, d.dm_type_code, d.superseded, " +
                "       d.project_code, d.part_numbers, d.program_code, d.file_type, " +
                "       c.chunk_text AS first_chunk_text, c.chunk_id AS first_chunk_id " +
                "FROM dela_documents d " +
                "LEFT JOIN dela_document_chunks c " +
                "  ON c.dmsn = d.dmsn AND c.business_unit = d.business_unit AND c.chunk_index = 0 " +
                "WHERE d.business_unit = ? " +
                "  AND d.part_numbers IS NOT NULL AND d.part_numbers != '' " +
                "  AND ("
            );
            List<Object> params = new ArrayList<>();
            params.add(businessUnit);
            for (int i = 0; i < pnTokens.size(); i++) {
                if (i > 0) sql.append(" OR ");
                // Comma-anchored LIKE — '%,TOKEN,%' against ',' || part_numbers || ','
                // ensures ABC-12 does NOT match ABC-123.
                sql.append("',' || d.part_numbers || ',' LIKE ?");
                params.add("%," + pnTokens.get(i) + ",%");
            }
            sql.append(") LIMIT ?");
            params.add(limit > 0 ? limit : 50);

            List<Map<String, Object>> rows = jdbcTemplate.queryForList(sql.toString(), params.toArray());

            for (Map<String, Object> row : rows) {
                com.tiptech.dela.dto.SearchResult r = new com.tiptech.dela.dto.SearchResult();
                String dmsn = (String) row.get("dmsn");
                String bu = (String) row.get("business_unit");
                r.setDmsn(dmsn);
                r.setBusinessUnit(bu);
                r.setDmStatus((String) row.get("dm_status"));
                r.setFileName((String) row.get("file_name"));
                r.setDocumentTitle((String) row.get("document_title"));
                r.setDocumentPath((String) row.get("document_path"));
                r.setDeptNumber((String) row.get("dept_number"));
                r.setDmTypeCode((String) row.get("dm_type_code"));
                r.setSuperseded((String) row.get("superseded"));
                r.setProjectCode((String) row.get("project_code"));
                r.setPartNumbers((String) row.get("part_numbers"));
                r.setProgramCode((String) row.get("program_code"));
                r.setFileType((String) row.get("file_type"));
                // Synthetic chunkId — searchDocumentsEnhanced merges by chunkId, so if multiple
                // PN-direct hits had null chunkId (LEFT JOIN miss for docs without chunks), they
                // would collide on null and overwrite each other in the merge map. Using a
                // deterministic synthetic ID ensures distinct PN-direct hits stay distinct, and
                // same (dmsn,bu) from two enhanced-search passes deduplicates correctly.
                String realChunkId = (String) row.get("first_chunk_id");
                r.setChunkId(realChunkId != null ? realChunkId : "pn-direct-" + dmsn + "-" + bu);
                r.setChunkIndex(0);
                r.setChunkText((String) row.get("first_chunk_text"));
                // Synthetic max similarity — direct PN match is a stronger signal than any
                // cosine score and should sort above vector hits when both surface the doc.
                r.setSimilarityScore(1.0);
                results.add(r);
            }
            logger.debug("PN direct lookup: {} hits for tokens={} BU={}", results.size(), pnTokens, businessUnit);
        } catch (Exception e) {
            logger.error("PN direct lookup failed for tokens={} BU={}: {}", pnTokens, businessUnit, e.getMessage(), e);
        }
        return results;
    }

    /**
     * Log query for audit purposes
     */
    public void logQuery(DelaUserContext userContext, String queryText,
                        int resultCount, long processingTimeMs, String sessionId) {
        try {
            String sql = "INSERT INTO dela_query_log " +
                "(login_id, business_unit, dept_number, query_text, result_count, " +
                "processing_time_ms, session_id) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?)";

            jdbcTemplate.update(sql,
                userContext.getLoginId(),
                userContext.getBusinessUnit(),
                userContext.getDeptResp(),
                queryText,
                resultCount,
                processingTimeMs,
                sessionId
            );

        } catch (Exception e) {
            logger.error("Failed to log query", e);
        }
    }

    /**
     * Get document metadata by DMSN and business unit
     */
    public Map<String, Object> getDocumentMetadata(String dmsn, String businessUnit) {
        try {
            String sql = "SELECT * FROM dela_documents WHERE dmsn = ? AND business_unit = ?";

            return jdbcTemplate.queryForObject(sql,
                new RowMapper<Map<String, Object>>() {
                    @Override
                    public Map<String, Object> mapRow(ResultSet rs, int rowNum) throws SQLException {
                        Map<String, Object> metadata = new HashMap<>();
                        metadata.put("dmsn", rs.getString("dmsn"));
                        metadata.put("businessUnit", rs.getString("business_unit"));
                        metadata.put("deptNumber", rs.getString("dept_number"));
                        metadata.put("dm_status", rs.getString("dm_status"));
                        metadata.put("fileName", rs.getString("file_name"));
                        metadata.put("documentTitle", rs.getString("document_title"));
                        metadata.put("revisionNumber", rs.getString("revision_number"));
                        metadata.put("chunkCount", rs.getInt("chunk_count"));
                        metadata.put("indexingStatus", rs.getString("indexing_status"));
                        return metadata;
                    }
                },
                dmsn, businessUnit
            );

        } catch (Exception e) {
            logger.debug("Document metadata not found for DMSN: {}, BU: {}", dmsn, businessUnit);
            return null;
        }
    }

    /**
     * Get indexing statistics
     */
    public Map<String, Object> getIndexingStats() {
        try {
            Map<String, Object> stats = new HashMap<>();

            Integer totalDocs = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_documents", Integer.class);
            Integer completedDocs = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_documents WHERE indexing_status = 'completed'", Integer.class);
            Integer failedDocs = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_documents WHERE indexing_status = 'failed'", Integer.class);
            Integer totalChunks = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_document_chunks", Integer.class);

            stats.put("totalDocuments", totalDocs);
            stats.put("completedDocuments", completedDocs);
            stats.put("failedDocuments", failedDocs);
            stats.put("totalChunks", totalChunks);

            return stats;

        } catch (Exception e) {
            logger.error("Failed to get indexing stats", e);
            return new HashMap<>();
        }
    }

    // ============================================================
    // Vector Extension Methods (Vectorlite with HNSW)
    // ============================================================

    /**
     * Load Vectorlite extension for vector operations with HNSW indexing
     */
    private void loadVectorExtension() {
        System.out.println("========================================");
        System.out.println("Starting Vectorlite extension loading...");
        System.out.println("========================================");

        try {
            jdbcTemplate.execute((Connection connection) -> {
                try {
                    // Try to load from classpath resources first
                    // NOTE: Do NOT declare extensionPath here - it would shadow the instance variable!
                    String extensionFilename = System.getProperty("os.name").toLowerCase().contains("win")
                        ? "vectorlite.dll"
                        : "vectorlite.so";

                    System.out.println("OS detected: " + System.getProperty("os.name"));
                    System.out.println("Looking for extension filename: " + extensionFilename);

                    try {
                        System.out.println("Attempting to load from classpath: sqlite-extensions/" + extensionFilename);
                        java.io.InputStream extensionStream = getClass().getClassLoader()
                            .getResourceAsStream("sqlite-extensions/" + extensionFilename);

                        if (extensionStream != null) {
                            // Extension found in classpath - need to extract it to temp directory
                            // because SQLite can only load from file system, not from JAR
                            java.io.File tempDir = new java.io.File(System.getProperty("java.io.tmpdir"), "dela-sqlite-extensions");
                            tempDir.mkdirs();

                            java.io.File tempExtension = new java.io.File(tempDir, extensionFilename);

                            // Copy from classpath to temp file
                            try (java.io.FileOutputStream fos = new java.io.FileOutputStream(tempExtension)) {
                                byte[] buffer = new byte[8192];
                                int bytesRead;
                                while ((bytesRead = extensionStream.read(buffer)) != -1) {
                                    fos.write(buffer, 0, bytesRead);
                                }
                            }
                            extensionStream.close();

                            extensionPath = tempExtension.getAbsolutePath();
                            System.out.println("Extracted Vectorlite extension to: " + extensionPath);
                        } else {
                            System.out.println("Extension not found in classpath, will try system path");
                        }
                    } catch (Exception e) {
                        System.out.println("Could not load extension from classpath: " + e.getMessage());
                    }

                    // If not found in classpath, try system path
                    if (extensionPath == null) {
                        extensionPath = System.getProperty("os.name").toLowerCase().contains("win")
                            ? "C:/sqlite-extensions/" + extensionFilename
                            : "/usr/local/lib/sqlite-extensions/" + extensionFilename;
                        System.out.println("Trying system path: " + extensionPath);
                    }

                    // Load the extension using SQL function
                    // SQLite JDBC driver automatically enables extension loading when using load_extension()
                    System.out.println("Attempting to load extension from path: " + extensionPath);

                    try (PreparedStatement stmt = connection.prepareStatement(
                            "SELECT load_extension(?)")) {
                        stmt.setString(1, extensionPath);
                        stmt.execute();
                    }

                    System.out.println("✅ Vectorlite extension loaded successfully from: " + extensionPath);
                    vectorExtensionLoaded = true;

                    // Verify extension is working
                    try (PreparedStatement stmt = connection.prepareStatement(
                            "SELECT vectorlite_info()")) {
                        try (ResultSet rs = stmt.executeQuery()) {
                            if (rs.next()) {
                                String info = rs.getString(1);
                                System.out.println("✅ Vectorlite info: " + info);
                            }
                        }
                    }

                    return null;

                } catch (Exception e) {
                    System.out.println("❌ CRITICAL: Could not load Vectorlite extension: " + e.getMessage());
                    System.out.println("❌ Full stack trace:");
                    e.printStackTrace(System.out);
                    System.out.println("❌ Vector search will NOT be available.");
                    vectorExtensionLoaded = false;
                    return null;
                }
            });

        } catch (Exception e) {
            System.out.println("❌ CRITICAL: Failed to load Vectorlite extension. Vector search will NOT be available.");
            e.printStackTrace(System.out);
            vectorExtensionLoaded = false;
        }

        // Log final status
        if (!vectorExtensionLoaded) {
            System.out.println("❌ FINAL STATUS: vectorExtensionLoaded = false - Vector operations WILL FAIL");
        }

        System.out.println("========================================");
        System.out.println("Vectorlite extension loading complete: " + (vectorExtensionLoaded ? "SUCCESS" : "FAILED"));
        System.out.println("Extension path stored in instance variable: " + extensionPath);
        System.out.println("========================================");
    }

    /**
     * Create vector tables for embeddings storage with HNSW indexing
     */
    private void createVectorTables() {
        try {
            System.out.println("Creating vector tables with HNSW index...");

            // Check if extension path was set during initialization
            if (extensionPath == null) {
                System.out.println("❌ CRITICAL ERROR: extensionPath is NULL!");
                System.out.println("❌ Extension was not loaded properly during initialization");
                throw new RuntimeException("Extension path not set - cannot create vector tables");
            }

            System.out.println("Extension path available: " + extensionPath);

            // IMPORTANT: Load extension on THIS connection before creating tables
            // SQLite requires extension to be loaded per-connection
            jdbcTemplate.execute((Connection connection) -> {
                try {
                    System.out.println("Loading vectorlite extension on this connection for table creation...");
                    System.out.println("Extension path: " + extensionPath);

                    // CRITICAL: Use a single statement to keep the extension loaded
                    // Load the extension first
                    try (PreparedStatement loadStmt = connection.prepareStatement("SELECT load_extension(?)")) {
                        loadStmt.setString(1, extensionPath);
                        ResultSet rs = loadStmt.executeQuery();
                        if (rs.next()) {
                            System.out.println("load_extension() returned: " + rs.getString(1));
                        }
                        rs.close();
                    }

                    System.out.println("Extension loaded, verifying with vectorlite_info()...");

                    // Verify extension is loaded
                    try (Statement verifyStmt = connection.createStatement()) {
                        ResultSet rs = verifyStmt.executeQuery("SELECT vectorlite_info()");
                        if (rs.next()) {
                            System.out.println("✅ Vectorlite verified: " + rs.getString(1));
                        }
                        rs.close();
                    }

                    System.out.println("Now creating dimension-specific vector tables...");

                    // ===================================================================
                    // MULTI-DIMENSION HNSW TABLE CREATION (v2.0.0)
                    // ===================================================================
                    // Create separate HNSW table for each configured dimension
                    // This allows supporting multiple embedding models with different dimensions
                    // (e.g., 1024d for Bedrock, 1536d for ada-002, 3072d for text-embedding-3-large)
                    // ===================================================================

                    Statement checkStmt = connection.createStatement();

                    for (Map.Entry<Integer, String> entry : dimensionTables.entrySet()) {
                        int dimension = entry.getKey();
                        String tableName = entry.getValue();

                        System.out.println("  Checking table: " + tableName + " (" + dimension + " dimensions)");

                        // Check if table already exists
                        ResultSet tableCheck = checkStmt.executeQuery(
                            "SELECT name FROM sqlite_master WHERE type='table' AND name='" + tableName + "'"
                        );
                        boolean tableExists = tableCheck.next();
                        tableCheck.close();

                        if (!tableExists) {
                            System.out.println("    Table does not exist, creating via Python...");

                            // ===================================================================
                            // PYTHON BRIDGE TABLE CREATION
                            // ===================================================================
                            // We use Python to create the table because:
                            // 1. JDBC vectorlite has Windows crash bug (GitHub Issue #27)
                            // 2. Python vectorlite works perfectly (tested and verified)
                            // 3. Python can create table with full HNSW support safely
                            // ===================================================================

                            // Use Python service to create dimension-specific table (avoids JDBC crash)
                            boolean created = pythonVectorService.initializeDatabaseWithDimension(tableName, dimension);

                            if (created) {
                                System.out.println("    ✓ Table " + tableName + " created successfully via Python (HNSW enabled)");
                            } else {
                                throw new RuntimeException("Failed to create table " + tableName + " via Python - check Python service logs");
                            }
                        } else {
                            System.out.println("    ✓ Table " + tableName + " already exists, skipping creation");
                        }
                    }

                    checkStmt.close();
                    System.out.println("✅ All dimension-specific vector tables created/verified");

                    // Update document chunks table to link with embeddings
                    // Note: embedding_rowid references dela_embeddings.rowid
                    System.out.println("Checking if embedding_rowid column exists...");

                    // Check if embedding_rowid column already exists
                    Statement checkColStmt = connection.createStatement();
                    ResultSet colCheck = checkColStmt.executeQuery(
                        "PRAGMA table_info(dela_document_chunks)"
                    );
                    boolean columnExists = false;
                    while (colCheck.next()) {
                        String colName = colCheck.getString("name");
                        if ("embedding_rowid".equals(colName)) {
                            columnExists = true;
                            break;
                        }
                    }
                    colCheck.close();
                    checkColStmt.close();

                    if (!columnExists) {
                        System.out.println("Adding embedding_rowid column to dela_document_chunks...");
                        Statement alterStmt = connection.createStatement();
                        alterStmt.execute(
                            "ALTER TABLE dela_document_chunks ADD COLUMN embedding_rowid INTEGER"
                        );
                        alterStmt.close();
                        System.out.println("✓ Column added successfully");
                    } else {
                        System.out.println("✓ embedding_rowid column already exists");
                    }

                    return null;
                } catch (Exception e) {
                    System.out.println("Failed to create vector tables on this connection: " + e.getMessage());
                    e.printStackTrace(System.out);
                    throw new RuntimeException("Failed to create vector tables", e);
                }
            });

            System.out.println("✅ Vector tables with HNSW index created successfully");
            System.out.println("HNSW configuration: M=32, ef_construction=200, ef_search=100, max_elements=10M");

        } catch (Exception e) {
            System.out.println("Failed to create vector tables");
            e.printStackTrace(System.out);
            throw new RuntimeException("Failed to create vector tables", e);
        }
    }

    /**
     * BATCH INSERT: Insert multiple embeddings in a SINGLE transaction (PERFORMANCE OPTIMIZATION)
     *
     * PERFORMANCE: 20-50x faster than individual inserts:
     * - Only ONE Python process (vs 50+)
     * - Only ONE database connection (vs 50+)
     * - Only ONE commit (vs 50+)
     * - Minimal overhead
     *
     * @param embeddings List of embeddings to insert (all must have same dimension)
     * @return List of rowids for successfully inserted embeddings
     * @throws IllegalArgumentException if embeddings have different dimensions or unsupported dimension
     */
    public List<Long> batchInsertEmbeddings(List<List<Double>> embeddings) {
        if (embeddings == null || embeddings.isEmpty()) {
            logger.warn("Batch insert called with empty embeddings list");
            return new ArrayList<>();
        }

        // Validate all embeddings have the same dimension
        int dimension = embeddings.get(0).size();
        for (List<Double> emb : embeddings) {
            if (emb.size() != dimension) {
                throw new IllegalArgumentException("All embeddings in batch must have same dimension. Expected: " + dimension + ", got: " + emb.size());
            }
        }

        // Validate dimension is supported
        validateEmbeddingDimension(embeddings.get(0));

        try {
            // Check if sharding is enabled
            if (shardManager != null && shardManager.isShardingEnabled()) {
                // NEW: Use sharded approach
                return batchInsertEmbeddingsSharded(embeddings, dimension);
            } else {
                // LEGACY: Use single table approach
                return batchInsertEmbeddingsLegacy(embeddings, dimension);
            }

        } catch (Exception e) {
            logger.error("BATCH INSERT: Failed: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to batch insert embeddings: " + e.getMessage(), e);
        }
    }

    /**
     * Batch insert embeddings using sharded tables (NEW)
     */
    private List<Long> batchInsertEmbeddingsSharded(List<List<Double>> embeddings, int dimension) {
        logger.info("BATCH INSERT SHARDED: Processing {} embeddings ({}d)", embeddings.size(), dimension);

        // Get appropriate shard for this dimension
        com.tiptech.dela.model.ShardInfo shard = shardManager.getOrCreateShard(dimension);

        logger.info("BATCH INSERT SHARDED: Using shard {} (capacity: {}/{})",
            shard.getTableName(), shard.getCurrentCount(), shard.getMaxElements());

        // Synchronize on rowidLock to make getNextRowid → batchInsertIntoShard → updateEmbeddingSequence
        // atomic. Without this lock, concurrent Spring Batch threads (throttleLimit=4) each call
        // getNextRowid() before either has inserted, producing overlapping rowid ranges (e.g. both
        // start at 100 and collide at 101–163). The same lock also serializes .hnsw file writes,
        // preventing "Index seems to be corrupted or unsupported" errors from vectorlite.
        synchronized (rowidLock) {
            long startingRowid = pythonVectorService.getNextRowid();
            logger.debug("BATCH INSERT SHARDED: Starting rowid: {}", startingRowid);

            // Build batch: List of (rowid, embedding) pairs
            List<Map.Entry<Long, List<Double>>> batch = new ArrayList<>();
            List<Long> rowids = new ArrayList<>();

            for (int i = 0; i < embeddings.size(); i++) {
                long rowid = startingRowid + i;
                batch.add(new java.util.AbstractMap.SimpleEntry<>(rowid, embeddings.get(i)));
                rowids.add(rowid);
            }

            // Call Python batch insert into shard
            int insertedCount = pythonVectorService.batchInsertIntoShard(
                shard.getTableName(),
                batch,
                dimension
            );

            if (insertedCount == embeddings.size()) {
                logger.info("BATCH INSERT SHARDED: ✓ Successfully inserted {} embeddings into shard {}",
                    insertedCount, shard.getTableName());

                // Update shard count
                shardManager.incrementShardCount(shard.getShardId(), insertedCount);

                // Update sequence to reserve rowids for next batch
                updateEmbeddingSequence(insertedCount);

                return rowids;
            } else if (insertedCount > 0) {
                logger.warn("BATCH INSERT SHARDED: Partial success - inserted {}/{} embeddings",
                    insertedCount, embeddings.size());

                // Update shard count for partial success
                shardManager.incrementShardCount(shard.getShardId(), insertedCount);

                // Update sequence for partial inserts too
                updateEmbeddingSequence(insertedCount);

                return rowids.subList(0, insertedCount);
            } else {
                logger.error("BATCH INSERT SHARDED: ✗ Failed to insert embeddings into shard {}",
                    shard.getTableName());
                return new ArrayList<>();
            }
        }
    }

    /**
     * Batch insert embeddings using legacy single table (LEGACY)
     */
    private List<Long> batchInsertEmbeddingsLegacy(List<List<Double>> embeddings, int dimension) {
        String tableName = getVectorTableForDimension(dimension);

        logger.info("BATCH INSERT LEGACY: Processing {} embeddings for table {} ({}d)",
            embeddings.size(), tableName, dimension);

        // Get starting rowid
        long startingRowid = pythonVectorService.getNextRowid();
        logger.debug("BATCH INSERT LEGACY: Starting rowid: {}", startingRowid);

        // Build batch: List of (rowid, embedding) pairs
        List<Map.Entry<Long, List<Double>>> batch = new ArrayList<>();
        List<Long> rowids = new ArrayList<>();

        for (int i = 0; i < embeddings.size(); i++) {
            long rowid = startingRowid + i;
            batch.add(new java.util.AbstractMap.SimpleEntry<>(rowid, embeddings.get(i)));
            rowids.add(rowid);
        }

        // Call Python batch insert
        int insertedCount = pythonVectorService.batchInsertEmbeddings(batch, tableName, dimension);

        if (insertedCount == embeddings.size()) {
            logger.info("BATCH INSERT LEGACY: ✓ Successfully inserted {} embeddings into {}",
                insertedCount, tableName);

            // Update sequence to reserve rowids for next batch
            updateEmbeddingSequence(insertedCount);

            return rowids;
        } else if (insertedCount > 0) {
            logger.warn("BATCH INSERT LEGACY: Partial success - inserted {}/{} embeddings",
                insertedCount, embeddings.size());

            // Update sequence for partial inserts too
            updateEmbeddingSequence(insertedCount);

            return rowids.subList(0, insertedCount);
        } else {
            logger.error("BATCH INSERT LEGACY: ✗ Failed to insert embeddings into {}", tableName);
            return new ArrayList<>();
        }
    }

    /**
     * Insert embedding vector for a document chunk
     *
     * IMPORTANT: Uses Python bridge to bypass Java/JNI crash on Windows
     *
     * MULTI-DIMENSION SUPPORT (v2.0.0):
     * Automatically detects embedding dimension and inserts into the appropriate table:
     * - 1024d → dela_embeddings_1024d (AWS Bedrock: Titan, Cohere)
     * - 1536d → dela_embeddings_1536d (OpenAI: text-embedding-ada-002)
     * - 3072d → dela_embeddings_3072d (OpenAI/Azure: text-embedding-3-large)
     *
     * @param embedding List of embedding values (dimension must be in supported list)
     * @return rowid of inserted embedding
     * @throws IllegalArgumentException if embedding dimension is not supported
     */
    public long insertEmbedding(List<Double> embedding) {
        // ===================================================================
        // MULTI-DIMENSION SUPPORT (v2.0.0) + SHARDING SUPPORT (v3.0.0)
        // ===================================================================
        // Validate dimension is supported
        validateEmbeddingDimension(embedding);
        int dimension = embedding.size();

        try {
            System.out.println("INSERT: Using Python bridge to insert embedding (bypassing Java/JNI crash)");
            System.out.println("INSERT: Embedding dimensions: " + dimension);
            System.out.println("INSERT: First few values: " + embedding.subList(0, Math.min(5, embedding.size())));

            // Get next rowid via Python
            long nextRowid = pythonVectorService.getNextRowid();
            System.out.println("INSERT: Next available rowid: " + nextRowid);

            // CRITICAL FIX: Check if sharding is enabled
            if (shardManager != null && shardManager.isShardingEnabled()) {
                // SHARDING ENABLED: Insert into appropriate shard
                System.out.println("INSERT: Sharding is ENABLED, using ShardManager");

                // Get or create available shard for this dimension
                com.tiptech.dela.model.ShardInfo shard = shardManager.getOrCreateShard(dimension);
                String shardTableName = shard.getTableName();

                System.out.println("INSERT: Target shard: " + shardTableName +
                    " (" + shard.getCurrentCount() + "/" + shard.getMaxElements() + " vectors)");

                // Insert into shard via Python
                long insertedRowid = pythonVectorService.insertEmbeddingIntoShard(
                    shardTableName, nextRowid, embedding, dimension
                );

                if (insertedRowid > 0) {
                    // Increment shard count
                    shardManager.incrementShardCount(shard.getShardId(), 1);
                    System.out.println("INSERT: ✓ Embedding inserted into shard " + shardTableName +
                        " (rowid=" + insertedRowid + ")");
                    return insertedRowid;
                } else {
                    throw new RuntimeException("Python insertion failed for shard " + shardTableName);
                }

            } else {
                // SHARDING DISABLED: Insert into non-sharded table
                String tableName = getVectorTableForDimension(dimension);
                System.out.println("INSERT: Sharding is DISABLED, using non-sharded table: " + tableName);

                // Insert via Python into dimension-specific table (NO JVM CRASH!)
                long insertedRowid = pythonVectorService.insertEmbeddingWithDimension(
                    nextRowid, embedding, tableName, dimension
                );

                if (insertedRowid > 0) {
                    System.out.println("INSERT: ✓ Embedding inserted into " + tableName +
                        " (rowid=" + insertedRowid + ")");
                    return insertedRowid;
                } else {
                    throw new RuntimeException("Python insertion failed for table " + tableName);
                }
            }

        } catch (Exception e) {
            System.out.println("Failed to insert embedding via Python: " + e.getMessage());
            System.out.println("Exception type: " + e.getClass().getName());
            e.printStackTrace(System.out);

            // Log to logger as well for visibility in DelaAI.log
            logger.error("Failed to insert embedding (dimension={}): {}", dimension, e.getMessage(), e);

            throw new RuntimeException("Failed to insert embedding: " + e.getMessage(), e);
        }
    }

    /**
     * Vector similarity search using Vectorlite HNSW index
     *
     * IMPORTANT: Uses Python bridge to bypass Java/JNI crash on Windows
     *
     * MULTI-DIMENSION SUPPORT (v2.0.0):
     * Automatically detects query embedding dimension and searches the appropriate table
     *
     * @param queryEmbedding Query vector (dimension must match one of the supported dimensions)
     * @param limit Maximum number of results
     * @param similarityThreshold Minimum similarity score (0.0 to 1.0)
     * @return List of matching document chunks with similarity scores
     * @throws IllegalArgumentException if query embedding dimension is not supported
     */
    public List<Map<String, Object>> vectorSearch(List<Double> queryEmbedding,
                                                   int limit,
                                                   double similarityThreshold) {
        // ===================================================================
        // MULTI-DIMENSION SUPPORT (v2.0.0)
        // ===================================================================
        // Validate dimension and get the appropriate table
        validateEmbeddingDimension(queryEmbedding);
        int dimension = queryEmbedding.size();
        String tableName = getVectorTableForDimension(dimension);

        try {
            System.out.println("SEARCH: Using Python bridge for vector search (bypassing Java/JNI crash)");
            System.out.println("SEARCH: Query dimensions: " + dimension + ", limit: " + limit + ", threshold: " + similarityThreshold);
            System.out.println("SEARCH: Target table: " + tableName);

            // Search via Python in dimension-specific table (NO JVM CRASH!)
            List<Map<String, Object>> pythonResults = pythonVectorService.searchVectorsWithDimension(
                queryEmbedding, limit, similarityThreshold, tableName, dimension
            );

            System.out.println("SEARCH: ✓ Found " + pythonResults.size() + " results via Python from " + tableName);

            // Join with document metadata from SQL
            // For now, return python results directly (can enhance later with JOIN)
            return pythonResults;

        } catch (Exception e) {
            System.out.println("Vector search via Python failed for table " + tableName + ": " + e.getMessage());
            e.printStackTrace(System.out);
            return List.of();
        }
    }

    /**
     * Convert List<Double> to byte array (float32 format for Vectorlite)
     * Validates for NaN, Infinity, and converts to little-endian float32 format
     */
    private byte[] doublesToBytes(List<Double> doubles) {
        // Validate input data for problematic values
        for (int i = 0; i < doubles.size(); i++) {
            Double d = doubles.get(i);
            if (d == null) {
                throw new IllegalArgumentException("Embedding contains null at index " + i);
            }
            if (Double.isNaN(d)) {
                System.out.println("WARNING: Embedding contains NaN at index " + i + ", replacing with 0.0");
                doubles.set(i, 0.0);
            }
            if (Double.isInfinite(d)) {
                System.out.println("WARNING: Embedding contains Infinity at index " + i + ", replacing with " + (d > 0 ? "1.0" : "-1.0"));
                doubles.set(i, d > 0 ? 1.0 : -1.0);
            }
        }

        // Allocate buffer: 4 bytes per float32
        ByteBuffer buffer = ByteBuffer.allocate(doubles.size() * 4);
        buffer.order(ByteOrder.LITTLE_ENDIAN);  // Windows/Intel x64 is little-endian

        for (Double d : doubles) {
            buffer.putFloat(d.floatValue());
        }

        byte[] result = buffer.array();
        System.out.println("Converted " + doubles.size() + " doubles to " + result.length + " bytes (float32 LE)");
        return result;
    }

    /**
     * Convert embedding to BLOB format for Vectorlite queries
     * (Alias for doublesToBytes for clarity in vector search context)
     */
    private byte[] convertEmbeddingToBlob(List<Double> embedding) {
        return doublesToBytes(embedding);
    }

    /**
     * Check if vector extension is loaded
     */
    public boolean isVectorExtensionLoaded() {
        return vectorExtensionLoaded;
    }

    // ========================================================================
    // CONVERSATION HISTORY METHODS
    // ========================================================================

    /**
     * Create a new conversation for a user
     *
     * @param conversationId UUID for the conversation
     * @param userLoginId User who owns this conversation
     * @param title Optional conversation title (can be null)
     */
    public void createConversation(String conversationId, String userLoginId, String title) {
        String sql = "INSERT INTO dela_conversations (conversation_id, user_login_id, title, created_at, last_message_at) " +
                     "VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)";

        jdbcTemplate.update(sql, conversationId, userLoginId, title);
        logger.debug("Created conversation {} for user {}", conversationId, userLoginId);
    }

    /**
     * Check if conversation exists and belongs to user (SECURITY CHECK)
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID
     * @return true if conversation exists and belongs to user
     */
    public boolean conversationBelongsToUser(String conversationId, String userLoginId) {
        String sql = "SELECT COUNT(*) FROM dela_conversations WHERE conversation_id = ? AND user_login_id = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, conversationId, userLoginId);
        return count != null && count > 0;
    }

    /**
     * Get conversation history for a user (newest first)
     * SECURITY: Only returns messages if conversation belongs to user
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID (for security check)
     * @param maxMessages Maximum number of messages to return
     * @return List of messages (newest first)
     */
    public List<Map<String, Object>> getConversationHistory(String conversationId, String userLoginId, int maxMessages) {
        // SECURITY: Verify conversation belongs to user
        if (!conversationBelongsToUser(conversationId, userLoginId)) {
            logger.warn("User {} attempted to access conversation {} they don't own", userLoginId, conversationId);
            throw new SecurityException("Unauthorized access to conversation");
        }

        String sql = "SELECT message_id, role, content, created_at, token_count, metadata " +
                     "FROM dela_messages " +
                     "WHERE conversation_id = ? AND user_login_id = ? " +
                     "ORDER BY created_at DESC " +
                     "LIMIT ?";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> message = new HashMap<>();
            message.put("messageId", rs.getLong("message_id"));
            message.put("role", rs.getString("role"));
            message.put("content", rs.getString("content"));
            message.put("createdAt", rs.getTimestamp("created_at"));
            message.put("tokenCount", rs.getInt("token_count"));
            message.put("metadata", rs.getString("metadata"));
            return message;
        }, conversationId, userLoginId, maxMessages);
    }

    /**
     * Save a message to conversation history
     * SECURITY: Only allows saving if conversation belongs to user
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID (for security check)
     * @param role Message role (system, user, assistant)
     * @param content Message content
     * @param metadata Optional JSON metadata
     * @return message_id of inserted message
     */
    public long saveMessage(String conversationId, String userLoginId, String role, String content, String metadata) {
        // SECURITY: Verify conversation belongs to user
        if (!conversationBelongsToUser(conversationId, userLoginId)) {
            logger.warn("User {} attempted to save message to conversation {} they don't own", userLoginId, conversationId);
            throw new SecurityException("Unauthorized access to conversation");
        }

        String sql = "INSERT INTO dela_messages (conversation_id, user_login_id, role, content, metadata, created_at) " +
                     "VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)";

        KeyHolder keyHolder = new org.springframework.jdbc.support.GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, conversationId);
            ps.setString(2, userLoginId);
            ps.setString(3, role);
            ps.setString(4, content);
            ps.setString(5, metadata);
            return ps;
        }, keyHolder);

        // Update conversation last_message_at
        updateConversationTimestamp(conversationId, userLoginId);

        Number key = keyHolder.getKey();
        return key != null ? key.longValue() : -1;
    }

    /**
     * Update conversation's last_message_at timestamp
     */
    private void updateConversationTimestamp(String conversationId, String userLoginId) {
        String sql = "UPDATE dela_conversations SET last_message_at = CURRENT_TIMESTAMP " +
                     "WHERE conversation_id = ? AND user_login_id = ?";
        jdbcTemplate.update(sql, conversationId, userLoginId);
    }

    /**
     * Get the most recent N messages for a user across all conversations in a single query.
     * Returns messages in DESC order (newest first) — caller reverses to chronological.
     *
     * @param userLoginId User login ID
     * @param limit       Maximum number of messages to return
     * @return List of messages with conversationId included
     */
    public List<Map<String, Object>> getRecentMessages(String userLoginId, int limit) {
        String sql = "SELECT m.message_id, m.role, m.content, m.created_at, m.metadata, m.conversation_id " +
                     "FROM dela_messages m " +
                     "JOIN dela_conversations c ON m.conversation_id = c.conversation_id " +
                     "WHERE c.user_login_id = ? AND c.is_active = 1 " +
                     "ORDER BY m.created_at DESC " +
                     "LIMIT ?";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> message = new HashMap<>();
            message.put("messageId", rs.getLong("message_id"));
            message.put("role", rs.getString("role"));
            message.put("content", rs.getString("content"));
            message.put("createdAt", rs.getTimestamp("created_at"));
            message.put("metadata", rs.getString("metadata"));
            message.put("conversationId", rs.getString("conversation_id"));
            return message;
        }, userLoginId, limit);
    }

    /**
     * Get all conversations for a user (sorted by most recent)
     *
     * @param userLoginId User login ID
     * @return List of conversation summaries
     */
    public List<Map<String, Object>> getUserConversations(String userLoginId) {
        String sql = "SELECT c.conversation_id, c.title, c.created_at, c.last_message_at, " +
                     "       (SELECT COUNT(*) FROM dela_messages WHERE conversation_id = c.conversation_id) as message_count " +
                     "FROM dela_conversations c " +
                     "WHERE c.user_login_id = ? AND c.is_active = 1 " +
                     "ORDER BY c.last_message_at DESC";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> conv = new HashMap<>();
            conv.put("conversationId", rs.getString("conversation_id"));
            conv.put("title", rs.getString("title"));
            conv.put("createdAt", rs.getTimestamp("created_at"));
            conv.put("lastMessageAt", rs.getTimestamp("last_message_at"));
            conv.put("messageCount", rs.getInt("message_count"));
            return conv;
        }, userLoginId);
    }

    /**
     * Update conversation title
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID (for security check)
     * @param title New title
     */
    public void updateConversationTitle(String conversationId, String userLoginId, String title) {
        // SECURITY: Verify conversation belongs to user
        if (!conversationBelongsToUser(conversationId, userLoginId)) {
            throw new SecurityException("Unauthorized access to conversation");
        }

        String sql = "UPDATE dela_conversations SET title = ? WHERE conversation_id = ? AND user_login_id = ?";
        jdbcTemplate.update(sql, title, conversationId, userLoginId);
    }

    /**
     * Soft delete conversation
     * Idempotent operation - safe to call multiple times
     *
     * @param conversationId Conversation ID
     * @param userLoginId User login ID (for security check)
     */
    public void deleteConversation(String conversationId, String userLoginId) {
        // Check if conversation exists and belongs to user
        if (!conversationBelongsToUser(conversationId, userLoginId)) {
            // Conversation doesn't exist or already deleted - this is OK (idempotent)
            logger.debug("Conversation {} not found or already deleted for user {} (idempotent operation)",
                conversationId, userLoginId);
            return;
        }

        // Soft delete: set is_active = 0
        String sql = "DELETA FROM dela_conversations WHERE conversation_id = ? AND user_login_id = ?";
        int rowsUpdated = jdbcTemplate.update(sql, conversationId, userLoginId);

        if (rowsUpdated > 0) {
            logger.info("Deleted conversation {} for user {}", conversationId, userLoginId);
        } else {
            logger.debug("Conversation {} already inactive for user {}", conversationId, userLoginId);
        }
    }

    /**
     * Soft delete ALL conversations for a user
     * Idempotent operation - safe to call multiple times
     *
     * @param userLoginId User login ID
     * @return Number of conversations deleted
     */
    public int deleteAllConversations(String userLoginId) {
        // Soft delete: set is_active = 0 for all user's conversations
        String sql = "UPDATE dela_conversations SET is_active = 0 WHERE user_login_id = ? AND is_active = 1";
        int rowsUpdated = jdbcTemplate.update(sql, userLoginId);

        if (rowsUpdated > 0) {
            logger.info("Deleted {} conversations for user {}", rowsUpdated, userLoginId);
        } else {
            logger.debug("No active conversations to delete for user {}", userLoginId);
        }

        return rowsUpdated;
    }

    /**
     * Test Vectorlite extension functionality and HNSW index
     */
    public void testVectorExtension() {
        if (!vectorExtensionLoaded) {
            logger.error("❌ Vectorlite extension is not loaded");
            return;
        }

        try {
            logger.info("Testing Vectorlite extension with HNSW...");

            // Test 1: Check Vectorlite info
            String info = jdbcTemplate.queryForObject("SELECT vectorlite_info()", String.class);
            logger.info("✅ Vectorlite info: {}", info);

            // Test 2: Create test vectors (3072-dim)
            List<Double> testVector1 = new java.util.ArrayList<>();
            List<Double> testVector2 = new java.util.ArrayList<>();
            for (int i = 0; i < 3072; i++) {
                testVector1.add(Math.random());
                testVector2.add(Math.random() * 0.5); // Different vector for similarity test
            }

            // Test 3: Insert test embeddings
            long rowid1 = insertEmbedding(testVector1);
            logger.info("✅ Test embedding 1 inserted with rowid: {}", rowid1);

            long rowid2 = insertEmbedding(testVector2);
            logger.info("✅ Test embedding 2 inserted with rowid: {}", rowid2);

            // Test 4: Query test embedding directly
            List<Map<String, Object>> results = jdbcTemplate.query(
                "SELECT rowid FROM dela_embeddings WHERE rowid = ?",
                new RowMapper<Map<String, Object>>() {
                    @Override
                    public Map<String, Object> mapRow(ResultSet rs, int rowNum) throws SQLException {
                        Map<String, Object> row = new HashMap<>();
                        row.put("rowid", rs.getLong("rowid"));
                        return row;
                    }
                },
                rowid1
            );

            if (!results.isEmpty()) {
                logger.info("✅ Test embedding query successful");
            }

            // Test 5: Test HNSW search using vectorlite_search
            String queryJson = "[" + String.join(",",
                testVector1.stream().map(String::valueOf).toArray(String[]::new)) + "]";

            List<Map<String, Object>> searchResults = jdbcTemplate.query(
                "SELECT rowid, distance FROM vectorlite_search('dela_embeddings', 'embedding', vector_from_json(?), 2, 'cosine')",
                new RowMapper<Map<String, Object>>() {
                    @Override
                    public Map<String, Object> mapRow(ResultSet rs, int rowNum) throws SQLException {
                        Map<String, Object> row = new HashMap<>();
                        row.put("rowid", rs.getLong("rowid"));
                        row.put("distance", rs.getDouble("distance"));
                        return row;
                    }
                },
                queryJson
            );

            if (!searchResults.isEmpty()) {
                logger.info("✅ HNSW search successful, found {} results", searchResults.size());
                for (Map<String, Object> result : searchResults) {
                    logger.info("  - rowid: {}, similarity: {}", result.get("rowid"), result.get("distance"));
                }
            }

            // Test 6: Cleanup test data
            jdbcTemplate.update("DELETE FROM dela_embeddings WHERE rowid = ?", rowid1);
            jdbcTemplate.update("DELETE FROM dela_embeddings WHERE rowid = ?", rowid2);
            logger.info("✅ Test data cleaned up");

            logger.info("✅✅✅ All Vectorlite HNSW tests PASSED!");

        } catch (Exception e) {
            logger.error("❌ Vectorlite extension test FAILED", e);
            throw new RuntimeException("Vectorlite extension test failed", e);
        }
    }

    // ============================================
    // Vector Search Methods for RAG
    // ============================================

    /**
     * Search for similar document chunks using HNSW vector similarity
     *
     * @param queryEmbedding The query embedding vector (3072 dimensions)
     * @param topK Number of results to return
     * @param similarityThreshold Minimum similarity score (0.0 to 1.0)
     * @param businessUnit Filter by business unit (null for no filter)
     * @return List of search results with chunk text and metadata
     */
    public List<Map<String, Object>> vectorSearch(List<Double> queryEmbedding, int topK,
                                                  double similarityThreshold, String businessUnit) {
        try {
            logger.debug("Performing vector search: topK={}, threshold={}, businessUnit={}",
                topK, similarityThreshold, businessUnit);

            // Convert embedding to BLOB format for Vectorlite
            byte[] embeddingBlob = convertEmbeddingToBlob(queryEmbedding);

            // Build SQL query with optional business unit filter
            StringBuilder sql = new StringBuilder();
            sql.append("SELECT ")
               .append("  c.chunk_id, ")
               .append("  c.dmsn, ")
               .append("  c.chunk_index, ")
               .append("  c.chunk_text, ")
               .append("  c.chunk_size, ")
               .append("  d.document_title, ")
               .append("  d.file_name, ")
               .append("  d.document_path, ")
               .append("  d.business_unit, ")
               .append("  d.uploaded_by, ")
               .append("  d.file_type, ")
               .append("  vectorlite_search(e.embedding_vector, ?, ?) as distance ")
               .append("FROM dela_embeddings e ")
               .append("INNER JOIN dela_document_chunks c ON c.embedding_rowid = e.rowid ")
               .append("INNER JOIN dela_documents d ON d.dmsn = c.dmsn AND (c.business_unit IS NULL OR d.business_unit = c.business_unit) ")
               .append("WHERE vectorlite_search(e.embedding_vector, ?, ?) IS NOT NULL ");

            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                sql.append("AND d.business_unit = ? ");
            }

            sql.append("ORDER BY distance ASC ")
               .append("LIMIT ?");

            // Prepare parameters
            final Object[] params;
            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                params = new Object[]{embeddingBlob, topK, embeddingBlob, topK, businessUnit, topK};
            } else {
                params = new Object[]{embeddingBlob, topK, embeddingBlob, topK, topK};
            }

            // CRITICAL FIX: Load vectorlite extension on this connection before executing search
            // SQLite extensions are connection-specific and must be loaded per connection
            return jdbcTemplate.execute((Connection connection) -> {
                logger.debug("SEARCH: Loading vectorlite extension on connection...");

                if (extensionPath == null || extensionPath.isEmpty()) {
                    throw new RuntimeException("Vectorlite extension path not initialized. Database may not be initialized.");
                }

                // Load extension using single statement to keep it active
                try (Statement stmt = connection.createStatement()) {
                    String loadExtensionSql = "SELECT load_extension('" +
                        extensionPath.replace("\\", "\\\\").replace("'", "''") + "')";
                    ResultSet rs = stmt.executeQuery(loadExtensionSql);
                    rs.close();
                }

                // Verify extension is loaded
                try (PreparedStatement verifyStmt = connection.prepareStatement("SELECT vectorlite_info()")) {
                    ResultSet rs = verifyStmt.executeQuery();
                    if (rs.next()) {
                        logger.debug("SEARCH: ✓ Vectorlite verified: {}", rs.getString(1));
                    }
                    rs.close();
                }

                // Execute vector search query
                logger.debug("SEARCH: Executing vector search query...");
                List<Map<String, Object>> results;
                try (PreparedStatement pstmt = connection.prepareStatement(sql.toString())) {
                    // Set parameters
                    for (int i = 0; i < params.length; i++) {
                        pstmt.setObject(i + 1, params[i]);
                    }

                    // Execute and map results
                    results = new ArrayList<>();
                    try (ResultSet rs = pstmt.executeQuery()) {
                        while (rs.next()) {
                            Map<String, Object> result = new HashMap<>();
                            result.put("chunkId", rs.getString("chunk_id"));
                            result.put("dmsn", rs.getString("dmsn"));
                            result.put("chunkIndex", rs.getInt("chunk_index"));
                            result.put("chunkText", rs.getString("chunk_text"));
                            result.put("chunkSize", rs.getInt("chunk_size"));
                            result.put("documentTitle", rs.getString("document_title"));
                            result.put("fileName", rs.getString("file_name"));
                            result.put("documentPath", rs.getString("document_path"));
                            result.put("businessUnit", rs.getString("business_unit"));
                            result.put("uploadedBy", rs.getString("uploaded_by"));
                            result.put("fileType", rs.getString("file_type"));

                            // Convert distance to similarity score (1 - distance for cosine)
                            double distance = rs.getDouble("distance");
                            double similarity = 1.0 - distance;
                            result.put("similarityScore", similarity);
                            result.put("distance", distance);

                            results.add(result);
                        }
                    }
                }

                // Filter by similarity threshold
                results.removeIf(r -> ((Double) r.get("similarityScore")) < similarityThreshold);

                logger.info("Vector search found {} results (after threshold filter)", results.size());

                return results;
            });

        } catch (Exception e) {
            logger.error("Vector search failed: {}", e.getMessage(), e);
            throw new RuntimeException("Vector search failed", e);
        }
    }

    /**
     * Search for similar document chunks using Python vectorlite service
     *
     * This method uses Python instead of JDBC to avoid Windows JNI crash issues.
     * It calls the Python vector service which performs the vector search,
     * then joins the results with document metadata using JDBC.
     *
     * @param queryEmbedding The query embedding vector (3072 dimensions)
     * @param topK Number of results to return
     * @param similarityThreshold Minimum similarity score (0.0 to 1.0)
     * @param businessUnit Filter by business unit (null for no filter)
     * @return List of search results with chunk text and metadata
     */
    public List<Map<String, Object>> vectorSearchViaPython(List<Double> queryEmbedding, int topK,
                                                           double similarityThreshold, String businessUnit) {
        try {
            logger.debug("Performing Python-based vector search: topK={}, threshold={}, businessUnit={}",
                topK, similarityThreshold, businessUnit);

            int dimension = queryEmbedding.size();

            // Check if sharding is enabled
            List<Map<String, Object>> pythonResults;

            if (shardManager != null && shardManager.isShardingEnabled()) {
                // NEW: Search across all shards
                pythonResults = vectorSearchSharded(queryEmbedding, topK, similarityThreshold, dimension);
            } else {
                // LEGACY: Search single table
                pythonResults = pythonVectorService.searchVectors(
                    queryEmbedding, topK, similarityThreshold
                );
            }

            if (pythonResults.isEmpty()) {
                logger.info("Python vector search found 0 results");
                return new ArrayList<>();
            }

            logger.debug("Python vector search returned {} results", pythonResults.size());

            // Step 2: Extract rowids from Python results
            List<Long> rowids = new ArrayList<>();
            Map<Long, Double> rowidToSimilarity = new HashMap<>();
            for (Map<String, Object> pyResult : pythonResults) {
                Long rowid = (Long) pyResult.get("rowid");
                Double similarity = (Double) pyResult.get("similarity");
                rowids.add(rowid);
                rowidToSimilarity.put(rowid, similarity);
            }

            // Step 3: Build SQL to fetch document metadata for these rowids
            StringBuilder sql = new StringBuilder();
            sql.append("SELECT ")
               .append("  c.chunk_id, ")
               .append("  c.dmsn, ")
               .append("  c.chunk_index, ")
               .append("  c.chunk_text, ")
               .append("  c.chunk_tokens, ")
               .append("  c.vector_id, ")
               .append("  d.document_title, ")
               .append("  d.file_name, ")
               .append("  d.document_path, ")
               .append("  d.business_unit, ")
               .append("  d.file_type, ")
               .append("  d.dm_status, ")
               .append("  d.dept_number, ")
               .append("  d.project_code, ")   // JMW-0001.05
               .append("  d.part_numbers, ")   // JMW-0002
               .append("  d.dm_type_code, ")   // JMW-0005/0003: for DmType cache lookup at filter time
               .append("  d.superseded, ")     // JMW-0005: superseded flag
               .append("  d.program_code ")    // JMW-0004: program code access control
               .append("FROM dela_document_chunks c ")
               .append("INNER JOIN dela_documents d ON d.dmsn = c.dmsn AND (c.business_unit IS NULL OR d.business_unit = c.business_unit) ")
               .append("WHERE c.vector_id IN (");

            // Add placeholders for rowids
            for (int i = 0; i < rowids.size(); i++) {
                if (i > 0) sql.append(", ");
                sql.append("?");
            }
            sql.append(")");

            // Add business unit filter if provided
            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                sql.append(" AND d.business_unit = ?");
            }

            // Step 4: Execute query to fetch document metadata
            Object[] params;
            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                params = new Object[rowids.size() + 1];
                for (int i = 0; i < rowids.size(); i++) {
                    params[i] = rowids.get(i);
                }
                params[rowids.size()] = businessUnit;
            } else {
                params = rowids.toArray();
            }

            List<Map<String, Object>> results = jdbcTemplate.query(sql.toString(), params, (rs, rowNum) -> {
                String vectorIdStr = rs.getString("vector_id");
                Long vectorId = vectorIdStr != null ? Long.parseLong(vectorIdStr) : null;
                Double similarity = rowidToSimilarity.get(vectorId);
                Double distance = similarity != null ? (1.0 - similarity) : 0.0;

                Map<String, Object> result = new HashMap<>();
                result.put("chunkId", rs.getString("chunk_id"));
                result.put("dmsn", rs.getString("dmsn"));
                result.put("chunkIndex", rs.getInt("chunk_index"));
                result.put("chunkText", rs.getString("chunk_text"));
                result.put("chunkTokens", rs.getInt("chunk_tokens"));
                result.put("vectorId", vectorId);
                result.put("documentTitle", rs.getString("document_title"));
                result.put("fileName", rs.getString("file_name"));
                result.put("documentPath", rs.getString("document_path"));
                result.put("businessUnit", rs.getString("business_unit"));
                result.put("fileType", rs.getString("file_type"));
                result.put("dmStatus", rs.getString("dm_status"));
                result.put("deptNumber", rs.getString("dept_number"));
                result.put("projectCode", rs.getString("project_code"));   // JMW-0001.05
                result.put("partNumbers", rs.getString("part_numbers"));   // JMW-0002
                result.put("dmTypeCode", rs.getString("dm_type_code"));    // JMW-0005/0003
                result.put("superseded", rs.getString("superseded"));      // JMW-0005
                result.put("programCode", rs.getString("program_code"));   // JMW-0004
                result.put("similarityScore", similarity);
                result.put("distance", distance);

                return result;
            });

            // Step 5: Sort by similarity score (descending)
            results.sort((a, b) -> Double.compare(
                (Double) b.get("similarityScore"),
                (Double) a.get("similarityScore")
            ));

            logger.info("Python-based vector search completed: {} results with metadata", results.size());

            return results;

        } catch (Exception e) {
            logger.error("Python-based vector search failed: {}", e.getMessage(), e);
            throw new RuntimeException("Python-based vector search failed", e);
        }
    }

    /**
     * Keyword fallback search on chunk_text using LIKE.
     *
     * Called when vector similarity search returns 0 results. Searches the raw stored
     * chunk text for any of the provided keywords. This handles queries like
     * "tell me about alcazar" where the term appears only as a passing mention
     * in a document and its chunk embedding is dominated by unrelated semantics.
     *
     * Results are assigned a fixed low similarity score (0.1) so the LLM still
     * receives the context, but callers can distinguish keyword matches from
     * real vector matches if needed.
     *
     * @param keywords list of search terms (already lower-cased by caller)
     * @param limit max rows to return
     * @param businessUnit optional BU filter
     * @return list of result maps using the same keys as vectorSearchViaPython
     */
    public List<Map<String, Object>> keywordSearchChunks(List<String> keywords, int limit, String businessUnit) {
        if (keywords == null || keywords.isEmpty()) return new ArrayList<>();

        try {
            StringBuilder sql = new StringBuilder();
            sql.append("SELECT DISTINCT c.chunk_id, c.dmsn, c.chunk_index, c.chunk_text, ")
               .append("  c.chunk_tokens, c.vector_id, ")
               .append("  d.document_title, d.file_name, d.document_path, d.business_unit, ")
               .append("  d.file_type, d.dm_status, d.dept_number, d.project_code, ")
               .append("  d.part_numbers, d.dm_type_code, d.superseded, d.program_code ")
               .append("FROM dela_document_chunks c ")
               .append("INNER JOIN dela_documents d ON d.dmsn = c.dmsn AND (c.business_unit IS NULL OR d.business_unit = c.business_unit) ")
               .append("WHERE (");

            List<Object> params = new ArrayList<>();
            for (int i = 0; i < keywords.size(); i++) {
                if (i > 0) sql.append(" OR ");
                sql.append("LOWER(c.chunk_text) LIKE ? OR LOWER(d.document_title) LIKE ?");
                params.add("%" + keywords.get(i).toLowerCase() + "%");
                params.add("%" + keywords.get(i).toLowerCase() + "%");
            }
            sql.append(")");

            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                sql.append(" AND d.business_unit = ?");
                params.add(businessUnit);
            }

            sql.append(" LIMIT ?");
            params.add(limit);

            logger.info("Keyword fallback search: keywords={}, BU={}", keywords, businessUnit);

            return jdbcTemplate.query(sql.toString(), params.toArray(), (rs, rowNum) -> {
                String vectorIdStr = rs.getString("vector_id");
                Long vectorId = vectorIdStr != null ? Long.parseLong(vectorIdStr) : null;

                Map<String, Object> result = new HashMap<>();
                result.put("chunkId",       rs.getString("chunk_id"));
                result.put("dmsn",          rs.getString("dmsn"));
                result.put("chunkIndex",    rs.getInt("chunk_index"));
                result.put("chunkText",     rs.getString("chunk_text"));
                result.put("chunkTokens",   rs.getInt("chunk_tokens"));
                result.put("vectorId",      vectorId);
                result.put("documentTitle", rs.getString("document_title"));
                result.put("fileName",      rs.getString("file_name"));
                result.put("documentPath",  rs.getString("document_path"));
                result.put("businessUnit",  rs.getString("business_unit"));
                result.put("fileType",      rs.getString("file_type"));
                result.put("dmStatus",      rs.getString("dm_status"));
                result.put("deptNumber",    rs.getString("dept_number"));
                result.put("projectCode",   rs.getString("project_code"));
                result.put("partNumbers",   rs.getString("part_numbers"));
                result.put("dmTypeCode",    rs.getString("dm_type_code"));
                result.put("superseded",    rs.getString("superseded"));
                result.put("programCode",   rs.getString("program_code"));
                result.put("similarityScore", 0.1);
                result.put("distance",        0.9);
                return result;
            });

        } catch (Exception e) {
            logger.error("Keyword fallback search failed: {}", e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    /**
     * Search across all shards (NEW - multi-table sharding)
     */
    private List<Map<String, Object>> vectorSearchSharded(List<Double> queryEmbedding, int topK,
                                                          double similarityThreshold, int dimension) {
        // Get all active shards for this dimension
        List<com.tiptech.dela.model.ShardInfo> shards = shardManager.getAllActiveShards(dimension);

        if (shards.isEmpty()) {
            logger.warn("No shards found for dimension={}d", dimension);
            return new ArrayList<>();
        }

        logger.info("SEARCH SHARDED: Searching across {} shards for dimension={}d", shards.size(), dimension);

        // Search all shards and collect results
        List<Map<String, Object>> allResults = new ArrayList<>();

        for (com.tiptech.dela.model.ShardInfo shard : shards) {
            logger.debug("SEARCH SHARDED: Searching shard {} ({}/{} vectors)",
                shard.getTableName(), shard.getCurrentCount(), shard.getMaxElements());

            try {
                // Search this shard (get more results per shard for better ranking)
                List<Map<String, Object>> shardResults = pythonVectorService.searchVectorsInShard(
                    queryEmbedding,
                    shard.getTableName(),
                    topK * 2,  // Over-fetch for better global ranking
                    similarityThreshold,
                    dimension
                );

                logger.debug("SEARCH SHARDED: Found {} results in shard {}",
                    shardResults.size(), shard.getTableName());

                allResults.addAll(shardResults);

            } catch (Exception e) {
                logger.error("SEARCH SHARDED: Failed to search shard {}: {}",
                    shard.getTableName(), e.getMessage());
                // Continue searching other shards
            }
        }

        logger.info("SEARCH SHARDED: Collected {} total results from {} shards",
            allResults.size(), shards.size());

        // Merge and re-rank results from all shards
        allResults.sort((a, b) ->
            Double.compare(
                (Double) b.getOrDefault("similarity", 0.0),
                (Double) a.getOrDefault("similarity", 0.0)
            )
        );

        // Limit to topK after merging
        if (allResults.size() > topK) {
            allResults = allResults.subList(0, topK);
        }

        logger.info("SEARCH SHARDED: Returning top {} results after global ranking", allResults.size());

        return allResults;
    }

    // ============================================
    // MULTI-DIMENSION HELPER METHODS (v2.0.0)
    // ============================================

    /**
     * Get the table name for a given embedding dimension
     *
     * @param dimension Embedding dimension (e.g., 1024, 1536, 3072)
     * @return Table name for this dimension
     * @throws IllegalArgumentException if dimension is not supported
     */
    public String getVectorTableForDimension(int dimension) {
        String tableName = dimensionTables.get(dimension);
        if (tableName == null) {
            throw new IllegalArgumentException(
                "Unsupported embedding dimension: " + dimension + ". " +
                "Supported dimensions: " + supportedDimensions + ". " +
                "Check dela.sqlite.vector.supported.dimensions in dela.properties or TIP database configuration."
            );
        }
        return tableName;
    }

    /**
     * Check if a dimension is supported
     *
     * @param dimension Embedding dimension to check
     * @return true if dimension is supported
     */
    public boolean isDimensionSupported(int dimension) {
        return supportedDimensions.contains(dimension);
    }

    /**
     * Get all supported dimensions
     *
     * @return List of supported dimensions
     */
    public List<Integer> getSupportedDimensions() {
        return new ArrayList<>(supportedDimensions);
    }

    /**
     * Validate embedding dimension and throw exception if not supported
     *
     * @param embedding Embedding vector to validate
     * @throws IllegalArgumentException if dimension is not supported
     */
    public void validateEmbeddingDimension(List<Double> embedding) {
        int dimension = embedding.size();
        if (!isDimensionSupported(dimension)) {
            throw new IllegalArgumentException(
                "Embedding dimension " + dimension + " is not supported. " +
                "Supported dimensions: " + supportedDimensions + ". " +
                "Check your AI provider's embedding model configuration in dela.properties. " +
                "Current provider may not be compatible with configured dimensions."
            );
        }
    }

    /**
     * Get dimension mapping information for debugging
     *
     * @return Map of dimension to table name
     */
    public Map<Integer, String> getDimensionTableMapping() {
        return new HashMap<>(dimensionTables);
    }

    /**
     * Get document statistics for RAG pipeline
     *
     * @param businessUnit Filter by business unit (null for all)
     * @return Statistics map
     */
    public Map<String, Object> getRAGStatistics(String businessUnit) {
        Map<String, Object> stats = new HashMap<>();

        try {
            String whereClause = businessUnit != null ? " WHERE business_unit = ?" : "";
            Object[] params = businessUnit != null ? new Object[]{businessUnit} : new Object[]{};

            // Total documents
            String docCountSql = "SELECT COUNT(*) FROM dela_documents" + whereClause;
            Integer docCount = jdbcTemplate.queryForObject(docCountSql, params, Integer.class);
            stats.put("totalDocuments", docCount != null ? docCount : 0);

            // Total chunks
            String chunkCountSql = "SELECT COUNT(*) FROM dela_document_chunks c " +
                                  "INNER JOIN dela_documents d ON d.dmsn = c.dmsn" + whereClause;
            Integer chunkCount = jdbcTemplate.queryForObject(chunkCountSql, params, Integer.class);
            stats.put("totalChunks", chunkCount != null ? chunkCount : 0);

            // Total embeddings
            Integer embeddingCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_embeddings", Integer.class);
            stats.put("totalEmbeddings", embeddingCount != null ? embeddingCount : 0);

            return stats;

        } catch (Exception e) {
            logger.error("Failed to get RAG statistics: {}", e.getMessage());
            stats.put("error", e.getMessage());
            return stats;
        }
    }

    /**
     * Update the embedding sequence counter after successful batch insert
     * This ensures the next batch of embeddings gets unique rowids
     *
     * @param count Number of embeddings inserted (to increment sequence by)
     */
    private void updateEmbeddingSequence(int count) {
        try {
            synchronized (rowidLock) {
                jdbcTemplate.update(
                    "UPDATE dela_embedding_sequence SET next_rowid = next_rowid + ? WHERE id = 1",
                    count
                );
                logger.debug("Updated embedding sequence by {} (next_rowid incremented)", count);
            }
        } catch (Exception e) {
            logger.error("Failed to update embedding sequence: {}", e.getMessage(), e);
        }
    }
}
