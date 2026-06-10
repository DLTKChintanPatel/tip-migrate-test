package com.tiptech.dela.repository;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.jdbc.core.JdbcTemplate;

import javax.sql.DataSource;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * DelaSkippedDocumentRepository - SQLite Repository for Skipped/Failed Documents
 *
 * Handles tracking of documents that failed during batch processing for retry mechanism.
 * This repository manages the dela_skipped_documents table in SQLite.
 *
 * Task: 2568750 - Store skipped document metadata for retry mechanism
 *
 * NOTE: This bean is configured via XML (dela-context.xml), not component scanning.
 * The @Repository annotation is intentionally removed to allow property injection via setDataSource().
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
public class DelaSkippedDocumentRepository {

    private static final Logger logger = LogManager.getLogger(DelaSkippedDocumentRepository.class);

    private JdbcTemplate jdbcTemplate;

    /**
     * Initialize the repository with SQLite DataSource
     * This is called by Spring during bean initialization
     *
     * @param dataSource SQLite DataSource
     */
    public void setDataSource(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
        logger.info("DelaSkippedDocumentRepository initialized with SQLite DataSource");
        initializeSchema();
    }

    /**
     * Initialize database schema for skipped documents tracking
     * Creates the dela_skipped_documents table and required indexes
     */
    private void initializeSchema() {
        try {
            logger.info("Initializing dela_skipped_documents schema...");

            // Enable WAL mode: allows concurrent reads during batch writes (no read/write blocking)
            jdbcTemplate.execute("PRAGMA journal_mode=WAL");

            // Wait up to 5s on a locked write before throwing SQLITE_BUSY
            jdbcTemplate.execute("PRAGMA busy_timeout=5000");

            // Create skipped documents table
            jdbcTemplate.execute(
                "CREATE TABLE IF NOT EXISTS dela_skipped_documents (" +
                "  skip_id INTEGER PRIMARY KEY AUTOINCREMENT," +
                "  dmsn TEXT NOT NULL," +
                "  business_unit TEXT NOT NULL," +
                "  file_name TEXT," +
                "  document_title TEXT," +
                "  error_type TEXT NOT NULL," +
                "  error_message TEXT," +
                "  skip_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP," +
                "  job_execution_id INTEGER," +
                "  retry_status TEXT DEFAULT 'PENDING'," +
                "  retry_count INTEGER DEFAULT 0," +
                "  resolved_date TIMESTAMP," +
                "  CONSTRAINT chk_retry_status CHECK (retry_status IN ('PENDING', 'RETRYING', 'SUCCESS', 'FAILED'))" +
                ")"
            );

            // Add retry_count column if it doesn't exist (for existing databases)
            try {
                jdbcTemplate.execute("ALTER TABLE dela_skipped_documents ADD COLUMN retry_count INTEGER DEFAULT 0");
                logger.info("✓ Added retry_count column to existing dela_skipped_documents table");
            } catch (Exception e) {
                // Column already exists or table doesn't exist yet - ignore
                logger.debug("retry_count column already exists or table is new: {}", e.getMessage());
            }

            // Create unique index for PENDING documents to prevent duplicates from multiple job runs
            // This allows only one PENDING record per (dmsn, business_unit) combination
            // Historical records (SUCCESS/FAILED) are preserved for audit trail
            jdbcTemplate.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_skipped_pending_unique " +
                "ON dela_skipped_documents(dmsn, business_unit) " +
                "WHERE retry_status = 'PENDING'");

            // Create indexes for efficient querying
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_skipped_status ON dela_skipped_documents(retry_status)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_skipped_error_type ON dela_skipped_documents(error_type)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_skipped_job_execution ON dela_skipped_documents(job_execution_id)");
            jdbcTemplate.execute("CREATE INDEX IF NOT EXISTS idx_skipped_date ON dela_skipped_documents(skip_date DESC)");

            logger.info("✓ dela_skipped_documents schema initialized successfully");

        } catch (Exception e) {
            logger.error("Failed to initialize dela_skipped_documents schema", e);
            throw new RuntimeException("Failed to initialize skipped documents schema", e);
        }
    }

    /**
     * Record a skipped document during batch processing
     * Called by DMSDocumentSkipListener when a document fails processing
     *
     * Uses UPSERT logic (INSERT OR REPLACE) to handle duplicates:
     * - If no PENDING record exists: INSERT new record
     * - If PENDING record exists: DELETE old + INSERT new (SQLite's INSERT OR REPLACE behavior)
     * - Prevents duplicate PENDING records from multiple job runs
     * - Historical records (SUCCESS/FAILED) are preserved
     *
     * @param dmsn Document Management Serial Number
     * @param businessUnit Business unit code (e.g., "CORP", "GOVT")
     * @param fileName Document file name
     * @param docTitle Document title
     * @param errorType Type of error (TIMEOUT, EXTRACTION_FAILED, EMBEDDING_FAILED, etc.)
     * @param errorMessage Detailed error message
     * @param jobExecutionId Spring Batch job execution ID
     */
    public void recordSkippedDocument(String dmsn, String businessUnit,
                                     String fileName, String docTitle,
                                     String errorType, String errorMessage,
                                     Long jobExecutionId) {
        try {
            // First, check if there's an existing PENDING record and get its retry_count
            String selectSql = "SELECT retry_count FROM dela_skipped_documents " +
                "WHERE dmsn = ? AND business_unit = ? AND retry_status = 'PENDING'";

            Integer currentRetryCount = null;
            try {
                currentRetryCount = jdbcTemplate.queryForObject(selectSql, Integer.class, dmsn, businessUnit);
            } catch (org.springframework.dao.EmptyResultDataAccessException e) {
                // No existing PENDING record - this is the first failure
                currentRetryCount = null;
            }

            // Delete any existing PENDING record for this document
            // This ensures no duplicates even if unique index wasn't created on existing table
            String deleteSql = "DELETE FROM dela_skipped_documents " +
                "WHERE dmsn = ? AND business_unit = ? AND retry_status = 'PENDING'";

            int deleted = jdbcTemplate.update(deleteSql, dmsn, businessUnit);

            if (deleted > 0) {
                logger.debug("Deleted existing PENDING record for DMSN={}, BU={} (retry_count was: {})",
                    dmsn, businessUnit, currentRetryCount);
            }

            // Calculate new retry count:
            // - If this is the first failure: retry_count = 0
            // - If this is a retry that failed again: retry_count = previous + 1
            int newRetryCount = (currentRetryCount != null) ? currentRetryCount + 1 : 0;

            // Now insert the new PENDING record with updated retry_count
            String insertSql = "INSERT INTO dela_skipped_documents " +
                "(dmsn, business_unit, file_name, document_title, error_type, " +
                "error_message, job_execution_id, skip_date, retry_status, retry_count) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 'PENDING', ?)";

            jdbcTemplate.update(insertSql,
                dmsn,
                businessUnit,
                fileName,
                docTitle,
                errorType,
                errorMessage,
                jobExecutionId,
                newRetryCount
            );

            logger.info("Recorded skipped document: DMSN={}, BU={}, ErrorType={}, RetryCount={}",
                dmsn, businessUnit, errorType, newRetryCount);

        } catch (Exception e) {
            logger.error("Failed to record skipped document: DMSN={}, BU={}", dmsn, businessUnit, e);
            // Don't throw exception - we don't want to fail the batch job because of tracking failure
        }
    }

    /**
     * Get all pending skipped documents for UI display
     * Returns documents with retry_status = 'PENDING' ordered by skip date (newest first)
     *
     * Used by: DmsBatchController GET /skipped-documents endpoint
     *
     * @return List of pending skipped documents with metadata
     */
    public List<Map<String, Object>> getPendingSkippedDocuments() {
        try {
            String sql = "SELECT skip_id, dmsn, business_unit, file_name, document_title, " +
                "error_type, error_message, skip_date, job_execution_id, retry_status, retry_count " +
                "FROM dela_skipped_documents " +
                "WHERE retry_status = 'PENDING' " +
                "ORDER BY skip_date DESC";

            return jdbcTemplate.query(sql, (rs, rowNum) -> mapSkippedDocument(rs));

        } catch (Exception e) {
            logger.error("Failed to get pending skipped documents", e);
            return new ArrayList<>();
        }
    }

    /**
     * Get count of pending skipped documents
     * Used for UI badge display
     *
     * @return Number of documents with retry_status = 'PENDING'
     */
    public int getPendingSkippedDocumentCount() {
        try {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM dela_skipped_documents WHERE retry_status = 'PENDING'",
                Integer.class
            );
            return count != null ? count : 0;

        } catch (Exception e) {
            logger.error("Failed to get pending skipped document count", e);
            return 0;
        }
    }

    /**
     * Mark a document retry as successful
     * Called by DMSDocumentWriter after successfully processing a previously skipped document
     *
     * @param dmsn Document Management Serial Number
     * @param businessUnit Business unit code
     */
    public void markRetrySuccess(String dmsn, String businessUnit) {
        try {
            String sql = "UPDATE dela_skipped_documents " +
                "SET retry_status = 'SUCCESS', resolved_date = CURRENT_TIMESTAMP " +
                "WHERE dmsn = ? AND business_unit = ? AND retry_status IN ('PENDING', 'RETRYING')";

            int updated = jdbcTemplate.update(sql, dmsn, businessUnit);

            if (updated > 0) {
                logger.info("Marked retry as successful: DMSN={}, BU={}", dmsn, businessUnit);
            } else {
                logger.debug("No pending skipped record found to mark as success: DMSN={}, BU={}",
                    dmsn, businessUnit);
            }

        } catch (Exception e) {
            logger.error("Failed to mark retry success: DMSN={}, BU={}", dmsn, businessUnit, e);
        }
    }

    /**
     * Get all skipped documents (including resolved ones) for a specific job execution
     * Useful for job-level reporting
     *
     * @param jobExecutionId Spring Batch job execution ID
     * @return List of skipped documents for this job
     */
    public List<Map<String, Object>> getSkippedDocumentsByJobExecution(Long jobExecutionId) {
        try {
            String sql = "SELECT skip_id, dmsn, business_unit, file_name, document_title, " +
                "error_type, error_message, skip_date, job_execution_id, retry_status, retry_count, resolved_date " +
                "FROM dela_skipped_documents " +
                "WHERE job_execution_id = ? " +
                "ORDER BY skip_date DESC";

            return jdbcTemplate.query(sql, (rs, rowNum) -> mapSkippedDocument(rs), jobExecutionId);

        } catch (Exception e) {
            logger.error("Failed to get skipped documents for job execution: {}", jobExecutionId, e);
            return new ArrayList<>();
        }
    }

    /**
     * Helper method to map ResultSet to skipped document map
     *
     * @param rs ResultSet from query
     * @return Map containing document metadata
     * @throws SQLException if result set access fails
     */
    private Map<String, Object> mapSkippedDocument(ResultSet rs) throws SQLException {
        Map<String, Object> doc = new HashMap<>();
        doc.put("skipId", rs.getLong("skip_id"));
        doc.put("dmsn", rs.getString("dmsn"));
        doc.put("businessUnit", rs.getString("business_unit"));
        doc.put("fileName", rs.getString("file_name"));
        doc.put("documentTitle", rs.getString("document_title"));
        doc.put("errorType", rs.getString("error_type"));
        doc.put("errorMessage", rs.getString("error_message"));
        doc.put("skipDate", rs.getTimestamp("skip_date"));
        doc.put("jobExecutionId", rs.getLong("job_execution_id"));
        doc.put("retryStatus", rs.getString("retry_status"));

        // retry_count - number of times document has been retried
        try {
            doc.put("retryCount", rs.getInt("retry_count"));
        } catch (SQLException e) {
            // Column may not exist in old database schema
            doc.put("retryCount", 0);
        }

        // resolved_date may be null for pending documents
        try {
            doc.put("resolvedDate", rs.getTimestamp("resolved_date"));
        } catch (SQLException e) {
            doc.put("resolvedDate", null);
        }

        return doc;
    }

    /**
     * Delete skipped document records for a specific (DMSN, BUSINESS_UNIT) pair.
     * Called by ObsoleteCleanupTasklet for per-BU obsolete purge.
     */
    public int deleteByDmsnAndBu(String dmsn, String businessUnit) {
        try {
            int deleted = jdbcTemplate.update(
                "DELETE FROM dela_skipped_documents WHERE dmsn = ? AND business_unit = ?",
                dmsn, businessUnit);
            if (deleted > 0) {
                logger.info("Purged {} skip-doc record(s) for obsolete DMSN={} BU={}", deleted, dmsn, businessUnit);
            }
            return deleted;
        } catch (Exception e) {
            logger.error("Failed to purge skip-doc records for DMSN={} BU={}", dmsn, businessUnit, e);
            return 0;
        }
    }

    /**
     * Delete all successfully resolved skipped documents
     * Used for cleanup/maintenance
     *
     * @return Number of records deleted
     */
    public int cleanupResolvedDocuments() {
        try {
            String sql = "DELETE FROM dela_skipped_documents WHERE retry_status = 'SUCCESS'";
            int deleted = jdbcTemplate.update(sql);

            if (deleted > 0) {
                logger.info("Cleaned up {} resolved skipped documents", deleted);
            }

            return deleted;

        } catch (Exception e) {
            logger.error("Failed to cleanup resolved documents", e);
            return 0;
        }
    }
}
