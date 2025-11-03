package com.tiptech.dela.repository;

import com.tiptech.dela.model.DelaUserContext;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;

import javax.sql.DataSource;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * DelaSQLiteRepository - SQLite Database Operations for Dela
 *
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

    /**
     * Initialize the repository with SQLite DataSource
     */
    public void setDataSource(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
        initializeSchema();
    }

    /**
     * Initialize database schema if not exists
     */
    private void initializeSchema() {
        try {
            logger.info("Initializing Dela SQLite schema...");

            // Create documents metadata table
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_documents (" +
                "  dmsn TEXT PRIMARY KEY," +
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
                "  CONSTRAINT valid_status CHECK (dm_status IN ('R', 'A', 'D', 'V'))" +
                ")"
            );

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

            logger.info("Dela SQLite schema initialized successfully");

        } catch (Exception e) {
            logger.error("Failed to initialize SQLite schema", e);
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
                "indexed_date, last_modified, indexing_status) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'completed')";

            jdbcTemplate.update(sql,
                dmsn,
                metadata.get("businessUnit"),
                metadata.get("deptNumber"),
                metadata.get("dm_status"),
                metadata.get("fileName"),
                metadata.get("fileType"),
                metadata.get("documentTitle"),
                metadata.get("revisionNumber"),
                metadata.get("documentPath"),
                metadata.get("contentType"),
                chunkCount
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
     * Save document chunk
     */
    public void saveDocumentChunk(String chunkId, String dmsn, int chunkIndex,
                                  String chunkText, int tokenCount, String vectorId) {
        try {
            String sql = "INSERT OR REPLACE INTO dela_document_chunks " +
                "(chunk_id, dmsn, chunk_index, chunk_text, chunk_tokens, vector_id) " +
                "VALUES (?, ?, ?, ?, ?, ?)";

            jdbcTemplate.update(sql, chunkId, dmsn, chunkIndex, chunkText, tokenCount, vectorId);

        } catch (Exception e) {
            logger.error("Failed to save document chunk: {}", chunkId, e);
        }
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
     * Get document metadata by DMSN
     */
    public Map<String, Object> getDocumentMetadata(String dmsn) {
        try {
            String sql = "SELECT * FROM dela_documents WHERE dmsn = ?";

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
                dmsn
            );

        } catch (Exception e) {
            logger.debug("Document metadata not found for DMSN: {}", dmsn);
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
}
