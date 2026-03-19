-- =====================================================
-- DELA Multi-Table Sharding Support
-- =====================================================
-- Version: 3.0
-- Purpose: Enable horizontal scaling to 14TB+ (700M+ vectors)
-- Strategy: Shard by business unit with 100K vectors per shard
-- =====================================================

-- -----------------------------------------------------
-- Table: dela_vector_shards
-- Purpose: Track all vector table shards
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS dela_vector_shards (
    shard_id TEXT PRIMARY KEY,              -- e.g., "3072d_S001" (no business unit)
    table_name TEXT UNIQUE NOT NULL,        -- e.g., "dela_embeddings_3072d_S001"
    dimension INTEGER NOT NULL,             -- 1024, 1536, 3072
    shard_sequence INTEGER NOT NULL,        -- 1, 2, 3, ... (sequential shard number)
    shard_strategy TEXT NOT NULL,           -- "sequential"
    max_elements INTEGER NOT NULL,          -- 100000 (100K vectors per shard)
    current_count INTEGER DEFAULT 0,        -- Current number of vectors in shard
    status TEXT DEFAULT 'active',           -- active, full, archived, deleted
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_indexed_date TIMESTAMP,            -- Last time a vector was added
    index_file_path TEXT,                   -- Path to .hnsw index file
    metadata TEXT                           -- JSON for additional properties
);

-- -----------------------------------------------------
-- Indexes for dela_vector_shards
-- -----------------------------------------------------
-- Fast lookup by dimension and sequence
CREATE INDEX IF NOT EXISTS idx_vector_shards_dim_seq
    ON dela_vector_shards(dimension, shard_sequence);

-- Filter by shard status
CREATE INDEX IF NOT EXISTS idx_vector_shards_status
    ON dela_vector_shards(status);

-- Find shards with capacity (for sequential selection)
CREATE INDEX IF NOT EXISTS idx_vector_shards_capacity
    ON dela_vector_shards(dimension, status, current_count, shard_sequence);

-- Sort by creation date for shard selection
CREATE INDEX IF NOT EXISTS idx_vector_shards_created
    ON dela_vector_shards(dimension, created_date);

-- -----------------------------------------------------
-- Alter existing dela_document_chunks table
-- Purpose: Track which shard each chunk belongs to
-- -----------------------------------------------------
-- Add shard tracking columns (idempotent - only add if not exists)
-- Note: SQLite doesn't support IF NOT EXISTS for ALTER TABLE, so handle in code

-- ALTER TABLE dela_document_chunks ADD COLUMN shard_id TEXT;
-- ALTER TABLE dela_document_chunks ADD COLUMN shard_table_name TEXT;

-- Index for fast shard lookup
CREATE INDEX IF NOT EXISTS idx_chunks_shard
    ON dela_document_chunks(shard_id);

CREATE INDEX IF NOT EXISTS idx_chunks_shard_table
    ON dela_document_chunks(shard_table_name);

-- -----------------------------------------------------
-- Shard Statistics View
-- Purpose: Real-time monitoring of shard health
-- -----------------------------------------------------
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
GROUP BY dimension;

-- -----------------------------------------------------
-- Shard Capacity Monitoring
-- Purpose: Alert when shards are approaching capacity
-- -----------------------------------------------------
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
ORDER BY fill_percentage DESC;

-- -----------------------------------------------------
-- Migration Helper: Identify documents without shards
-- Purpose: Find existing documents that need migration
-- -----------------------------------------------------
CREATE VIEW IF NOT EXISTS v_documents_needing_migration AS
SELECT
    d.dmsn,
    d.business_unit,
    d.created_date,
    COUNT(c.chunk_id) as chunk_count
FROM dela_documents d
LEFT JOIN dela_document_chunks c ON d.dmsn = c.dmsn
WHERE c.shard_id IS NULL
GROUP BY d.dmsn, d.business_unit, d.created_date
ORDER BY d.created_date DESC;

-- =====================================================
-- Deployment Notes
-- =====================================================
-- 1. Run this script on existing databases to add sharding support
-- 2. Existing vector tables (dela_embeddings_*) remain unchanged
-- 3. New documents will automatically use sharded tables
-- 4. Migration of existing documents is optional (see migration guide)
--
-- Post-deployment checklist:
-- ✓ Verify dela_vector_shards table exists
-- ✓ Check v_shard_statistics view returns data
-- ✓ Enable sharding in dela.properties: dela.sharding.enabled=true
-- ✓ Monitor shard creation in logs during first document index
-- =====================================================
