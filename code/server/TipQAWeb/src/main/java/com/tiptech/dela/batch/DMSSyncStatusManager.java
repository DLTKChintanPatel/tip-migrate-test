package com.tiptech.dela.batch;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;

/**
 * Manages DMS Sync Status in database
 *
 * Tracks the completion status of the one-time sync job to prevent
 * accidental re-execution after successful completion.
 *
 * Status Flow:
 * NOT_STARTED -> IN_PROGRESS -> COMPLETED (blocks future runs)
 *             -> IN_PROGRESS -> FAILED (allows retry)
 *
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@Component
@Lazy
public class DMSSyncStatusManager {

    private static final Logger logger = LogManager.getLogger(DMSSyncStatusManager.class);
    private static final String JOB_NAME = "dmsVectorSyncJob";

    @Autowired
    private DataSource dataSource;

    private JdbcTemplate jdbcTemplate;

    @Value("${dms.sync.enabled:true}")
    private boolean syncEnabled;

    /** True when the TIP main datasource is Oracle; false for SQL Server (default). */
    private boolean isOracle = false;
    private boolean dbTypeDetected = false;

    public void init() {
        if (jdbcTemplate == null) {
            jdbcTemplate = new JdbcTemplate(dataSource);
        }
        if (!dbTypeDetected) {
            try (Connection conn = dataSource.getConnection()) {
                String dbProduct = conn.getMetaData().getDatabaseProductName();
                this.isOracle = dbProduct != null && dbProduct.toLowerCase().contains("oracle");
                logger.info("Database product detected: {} (isOracle={})", dbProduct, isOracle);
            } catch (Exception e) {
                logger.warn("Could not detect database type, defaulting to SQL Server syntax: {}", e.getMessage());
                this.isOracle = false;
            }
            dbTypeDetected = true;
        }
    }

    /**
     * Returns the SQL expression for the current timestamp, appropriate for the detected database.
     * SQL Server: GETDATE()  |  Oracle: SYSTIMESTAMP
     */
    private String now() {
        return isOracle ? "SYSTIMESTAMP" : "GETDATE()";
    }

    /**
     * Returns the SQL expression for elapsed seconds since START_TIME, appropriate for the detected database.
     * SQL Server: DATEDIFF(SECOND, START_TIME, GETDATE())
     * Oracle:     ROUND((CAST(SYSTIMESTAMP AS DATE) - CAST(START_TIME AS DATE)) * 86400)
     *
     * NOTE: SYSTIMESTAMP - START_TIME (TIMESTAMP - TIMESTAMP) returns INTERVAL DAY TO SECOND in Oracle.
     * ROUND() does not accept INTERVAL, causing ORA-01722. Casting both sides to DATE first gives
     * a plain NUMBER (fractional days), which can then be multiplied by 86400 and rounded safely.
     */
    private String elapsedSeconds() {
        return isOracle
            ? "ROUND((CAST(SYSTIMESTAMP AS DATE) - CAST(START_TIME AS DATE)) * 86400)"
            : "DATEDIFF(SECOND, START_TIME, GETDATE())";
    }

    /**
     * Returns the opening SELECT clause with a row limit of 1, appropriate for the detected database.
     * SQL Server: SELECT TOP 1  |  Oracle: SELECT (limit appended at end via fetchFirst1())
     */
    private String selectTop1() {
        return isOracle ? "SELECT" : "SELECT TOP 1";
    }

    /**
     * Returns the trailing row-limit clause for a single-row query, appropriate for the detected database.
     * SQL Server: ""  |  Oracle: FETCH FIRST 1 ROWS ONLY
     */
    private String fetchFirst1() {
        return isOracle ? "\nFETCH FIRST 1 ROWS ONLY" : "";
    }

    /**
     * Check if sync is allowed to run
     *
     * Returns false if:
     * - dms.sync.enabled property is false
     * - A COMPLETED sync already exists in database
     * - A sync is currently IN_PROGRESS
     */
    public boolean isSyncAllowed() {
        init();

        // Check 1: Property flag
        if (!syncEnabled) {
            logger.warn("Sync execution blocked: dms.sync.enabled=false in dela.properties");
            return false;
        }

        // Check 2: Database status
        try {
            String sql = selectTop1() + " SYNC_STATUS\n" +
                "FROM DMS_SYNC_STATUS\n" +
                "WHERE JOB_NAME = ?\n" +
                "ORDER BY ID DESC" + fetchFirst1();

            List<String> statuses = jdbcTemplate.query(sql,
                (rs, rowNum) -> rs.getString("SYNC_STATUS"),
                JOB_NAME);

            if (statuses.isEmpty()) {
                logger.info("No previous sync found in database - execution allowed");
                return true;
            }

            String lastStatus = statuses.get(0);

            if ("COMPLETED".equals(lastStatus)) {
                logger.warn("Sync execution blocked: Previous sync COMPLETED successfully");
                logger.warn("To re-run: UPDATE DMS_SYNC_STATUS SET SYNC_STATUS='NOT_STARTED' WHERE JOB_NAME='dmsVectorSyncJob'");
                return false;
            }

            if ("IN_PROGRESS".equals(lastStatus)) {
                logger.warn("Sync execution blocked: Another sync is currently IN_PROGRESS");
                return false;
            }

            // Status is FAILED, STOPPED, CANCELLED, or NOT_STARTED - allow execution
            logger.info("Last sync status: {} - execution allowed", lastStatus);
            return true;

        } catch (Exception e) {
            logger.error("Error checking sync status from database: {}", e.getMessage());
            // If table doesn't exist or query fails, allow execution (fail-safe)
            logger.warn("Defaulting to ALLOW execution due to database check failure");
            return true;
        }
    }

    /**
     * Get last sync status from database
     * Task 2591407: Used to determine if checkpoint should be reset on fresh start
     *
     * @return Last sync status (COMPLETED, IN_PROGRESS, STOPPED, FAILED, etc.) or null if no previous sync
     */
    public String getLastSyncStatus() {
        init();

        try {
            String sql = selectTop1() + " SYNC_STATUS\n" +
                "FROM DMS_SYNC_STATUS\n" +
                "WHERE JOB_NAME = ?\n" +
                "ORDER BY ID DESC" + fetchFirst1();

            List<String> statuses = jdbcTemplate.query(sql,
                (rs, rowNum) -> rs.getString("SYNC_STATUS"),
                JOB_NAME);

            if (statuses.isEmpty()) {
                return null;  // No previous sync found
            }

            return statuses.get(0);

        } catch (Exception e) {
            logger.error("Error getting last sync status: {}", e.getMessage());
            return null;
        }
    }

    /**
     * Get complete summary of the last sync from DMS_SYNC_STATUS.
     *
     * Used as a fallback in DmsBatchController.getBatchJobStatus() when Spring Batch
     * metadata is unavailable (e.g. in-memory JobRepository cleared after server restart).
     * DMS_SYNC_STATUS is persisted in SQL Server and survives restarts.
     *
     * @return Map with keys SYNC_STATUS, JOB_EXECUTION_ID, START_TIME, END_TIME,
     *         DURATION_SECONDS, TOTAL_DOCUMENTS_PROCESSED, SUCCESSFUL_DOCUMENTS,
     *         FAILED_DOCUMENTS, TOTAL_CHUNKS_CREATED, LAST_PROCESSED_DMSN,
     *         LAST_PROCESSED_BUSINESS_UNIT — or null if no record found.
     */
    public java.util.Map<String, Object> getLastSyncSummary() {
        init();
        try {
            String sql = selectTop1() +
                " SYNC_STATUS, JOB_EXECUTION_ID, START_TIME, END_TIME, DURATION_SECONDS," +
                " TOTAL_DOCUMENTS_PROCESSED, SUCCESSFUL_DOCUMENTS, FAILED_DOCUMENTS," +
                " TOTAL_CHUNKS_CREATED, LAST_PROCESSED_DMSN, LAST_PROCESSED_BUSINESS_UNIT\n" +
                "FROM DMS_SYNC_STATUS\n" +
                "WHERE JOB_NAME = ?\n" +
                "ORDER BY ID DESC" + fetchFirst1();

            List<java.util.Map<String, Object>> rows = jdbcTemplate.queryForList(sql, JOB_NAME);
            return rows.isEmpty() ? null : rows.get(0);
        } catch (Exception e) {
            logger.error("Error getting last sync summary: {}", e.getMessage());
            return null;
        }
    }

    /**
     * Get blocking reason (for error messages)
     */
    public String getBlockingReason() {
        init();

        if (!syncEnabled) {
            return "dms.sync.enabled=false in dela.properties. Set to true to enable execution.";
        }

        try {
            String sql = selectTop1() + "\n" +
                "    SYNC_STATUS,\n" +
                "    END_TIME,\n" +
                "    TOTAL_DOCUMENTS_PROCESSED,\n" +
                "    SUCCESSFUL_DOCUMENTS\n" +
                "FROM DMS_SYNC_STATUS\n" +
                "WHERE JOB_NAME = ?\n" +
                "ORDER BY ID DESC" + fetchFirst1();

            List<String> reasons = jdbcTemplate.query(sql, (rs, rowNum) -> {
                String status = rs.getString("SYNC_STATUS");
                if ("COMPLETED".equals(status)) {
                    return String.format(
                        "Sync already COMPLETED on %s (processed %d documents, %d successful). " +
                        "To re-run, execute: UPDATE DMS_SYNC_STATUS SET SYNC_STATUS='NOT_STARTED' WHERE JOB_NAME='dmsVectorSyncJob'",
                        rs.getTimestamp("END_TIME"),
                        rs.getInt("TOTAL_DOCUMENTS_PROCESSED"),
                        rs.getInt("SUCCESSFUL_DOCUMENTS")
                    );
                } else if ("IN_PROGRESS".equals(status)) {
                    return "Another sync is currently running. Please wait for it to complete.";
                }
                return "Unknown reason";
            }, JOB_NAME);

            return reasons.isEmpty() ? "Sync blocked by unknown reason" : reasons.get(0);

        } catch (Exception e) {
            return "Error checking sync status: " + e.getMessage();
        }
    }

    /**
     * Record sync start in database
     */
    public void recordSyncStart(Long jobExecutionId) {
        init();

        try {
            // Check if record already exists for this job execution
            String checkSql = "SELECT COUNT(*) FROM DMS_SYNC_STATUS WHERE JOB_EXECUTION_ID = ?";
            Integer count = jdbcTemplate.queryForObject(checkSql, Integer.class, jobExecutionId);

            if (count != null && count > 0) {
                logger.warn("⚠ Sync status record already exists for Job Execution ID: {} - skipping INSERT", jobExecutionId);
                return;
            }

            String sql = "INSERT INTO DMS_SYNC_STATUS (\n" +
                "    JOB_NAME, JOB_EXECUTION_ID, SYNC_STATUS, START_TIME,\n" +
                "    CHECKPOINT_FILE, ERROR_LOG_FILE, CREATED_BY\n" +
                ") VALUES (?, ?, 'IN_PROGRESS', " + now() + ", 'sync_checkpoint.json',\n" +
                "         'sync_errors.log', 'SYSTEM')";

            jdbcTemplate.update(sql, JOB_NAME, jobExecutionId);
            logger.info("✓ Sync status recorded: IN_PROGRESS (Job Execution ID: {})", jobExecutionId);

        } catch (Exception e) {
            logger.error("Failed to record sync start: {}", e.getMessage());
        }
    }

    /**
     * Record sync completion in database
     */
    public void recordSyncCompletion(Long jobExecutionId, String finalStatus,
                                     int totalProcessed, int successful, int failed,
                                     int totalChunks, long lastDmsn, String lastBU) {
        init();

        try {
            String sql = "UPDATE DMS_SYNC_STATUS\n" +
                "SET SYNC_STATUS = ?,\n" +
                "    END_TIME = " + now() + ",\n" +
                "    DURATION_SECONDS = " + elapsedSeconds() + ",\n" +
                "    TOTAL_DOCUMENTS_PROCESSED = ?,\n" +
                "    SUCCESSFUL_DOCUMENTS = ?,\n" +
                "    FAILED_DOCUMENTS = ?,\n" +
                "    TOTAL_CHUNKS_CREATED = ?,\n" +
                "    LAST_PROCESSED_DMSN = ?,\n" +
                "    LAST_PROCESSED_BUSINESS_UNIT = ?,\n" +
                "    UPDATED_DATE = " + now() + ",\n" +
                "    UPDATED_BY = 'SYSTEM'\n" +
                "WHERE JOB_EXECUTION_ID = ?";

            int updated = jdbcTemplate.update(sql,
                finalStatus, totalProcessed, successful, failed,
                totalChunks, lastDmsn, lastBU, jobExecutionId);

            if (updated > 0) {
                logger.info("✓ Sync status updated: {} (Job Execution ID: {})", finalStatus, jobExecutionId);

                if ("COMPLETED".equals(finalStatus)) {
                    logger.warn("═══════════════════════════════════════════════════");
                    logger.warn("  IMPORTANT: One-time sync COMPLETED");
                    logger.warn("═══════════════════════════════════════════════════");
                    logger.warn("Future sync executions are now BLOCKED.");
                    logger.warn("To allow re-execution, you must manually:");
                    logger.warn("  1. Set dms.sync.enabled=true in dela.properties");
                    logger.warn("  2. Execute SQL: UPDATE DMS_SYNC_STATUS SET SYNC_STATUS='NOT_STARTED' WHERE JOB_NAME='dmsVectorSyncJob'");
                    logger.warn("═══════════════════════════════════════════════════");
                }
            } else {
                // UPDATE affected 0 rows - row doesn't exist, INSERT as fallback
                // Task 2570169: Fix DMS_SYNC_STATUS table update failure
                logger.error("⚠ UPDATE affected 0 rows for Job Execution ID: {} - attempting INSERT as fallback", jobExecutionId);

                try {
                    String insertSql = "INSERT INTO DMS_SYNC_STATUS (\n" +
                        "    JOB_NAME, JOB_EXECUTION_ID, SYNC_STATUS,\n" +
                        "    START_TIME, END_TIME, DURATION_SECONDS,\n" +
                        "    TOTAL_DOCUMENTS_PROCESSED, SUCCESSFUL_DOCUMENTS, FAILED_DOCUMENTS,\n" +
                        "    TOTAL_CHUNKS_CREATED, LAST_PROCESSED_DMSN, LAST_PROCESSED_BUSINESS_UNIT,\n" +
                        "    CHECKPOINT_FILE, ERROR_LOG_FILE, CREATED_BY, CREATED_DATE\n" +
                        ") VALUES (?, ?, ?, " + now() + ", " + now() + ", 0,\n" +
                        "         ?, ?, ?, ?, ?, ?,\n" +
                        "         'dela_sync_checkpoint.json', 'dela_sync_errors.log',\n" +
                        "         'SYSTEM', " + now() + ")";

                    jdbcTemplate.update(insertSql,
                        JOB_NAME, jobExecutionId, finalStatus,
                        totalProcessed, successful, failed,
                        totalChunks, lastDmsn, lastBU);

                    logger.error("✓ Fallback INSERT completed for Job Execution ID: {}", jobExecutionId);

                    if ("COMPLETED".equals(finalStatus)) {
                        logger.warn("═══════════════════════════════════════════════════");
                        logger.warn("  IMPORTANT: One-time sync COMPLETED");
                        logger.warn("═══════════════════════════════════════════════════");
                        logger.warn("Future sync executions are now BLOCKED.");
                        logger.warn("To allow re-execution, you must manually:");
                        logger.warn("  1. Set dms.sync.enabled=true in dela.properties");
                        logger.warn("  2. Execute SQL: UPDATE DMS_SYNC_STATUS SET SYNC_STATUS='NOT_STARTED' WHERE JOB_NAME='dmsVectorSyncJob'");
                        logger.warn("═══════════════════════════════════════════════════");
                    }

                } catch (Exception insertEx) {
                    logger.error("Failed to INSERT fallback record: {}", insertEx.getMessage());
                }
            }

        } catch (Exception e) {
            logger.error("Failed to record sync completion: {}", e.getMessage());
        }
    }

    /**
     * Record sync failure
     */
    public void recordSyncFailure(Long jobExecutionId, String errorMessage) {
        init();

        try {
            String sql = "UPDATE DMS_SYNC_STATUS\n" +
                "SET SYNC_STATUS = 'FAILED',\n" +
                "    END_TIME = " + now() + ",\n" +
                "    DURATION_SECONDS = " + elapsedSeconds() + ",\n" +
                "    ERROR_MESSAGE = ?,\n" +
                "    UPDATED_DATE = " + now() + ",\n" +
                "    UPDATED_BY = 'SYSTEM'\n" +
                "WHERE JOB_EXECUTION_ID = ?";

            jdbcTemplate.update(sql, errorMessage, jobExecutionId);
            logger.info("✓ Sync status updated: FAILED (Job Execution ID: {})", jobExecutionId);
            logger.info("Retry is allowed for failed sync executions");

        } catch (Exception e) {
            logger.error("Failed to record sync failure: {}", e.getMessage());
        }
    }

    /**
     * Record sync stopped by user
     *
     * Task 2577997: Implement REST API endpoint to stop running DMS Vector Sync batch job
     *
     * Records when a sync job is stopped gracefully by user request.
     * Stopped jobs can be restarted later from checkpoint.
     */
    public void recordSyncStopped(Long jobExecutionId, int totalProcessed,
                                  int successful, int failed, int totalChunks,
                                  long lastDmsn, String lastBU) {
        init();

        try {
            String sql = "UPDATE DMS_SYNC_STATUS\n" +
                "SET SYNC_STATUS = 'STOPPED',\n" +
                "    END_TIME = " + now() + ",\n" +
                "    DURATION_SECONDS = " + elapsedSeconds() + ",\n" +
                "    TOTAL_DOCUMENTS_PROCESSED = ?,\n" +
                "    SUCCESSFUL_DOCUMENTS = ?,\n" +
                "    FAILED_DOCUMENTS = ?,\n" +
                "    TOTAL_CHUNKS_CREATED = ?,\n" +
                "    LAST_PROCESSED_DMSN = ?,\n" +
                "    LAST_PROCESSED_BUSINESS_UNIT = ?,\n" +
                "    ERROR_MESSAGE = 'Job stopped by user request',\n" +
                "    UPDATED_DATE = " + now() + ",\n" +
                "    UPDATED_BY = 'SYSTEM'\n" +
                "WHERE JOB_EXECUTION_ID = ?";

            int updated = jdbcTemplate.update(sql,
                totalProcessed, successful, failed, totalChunks,
                lastDmsn, lastBU, jobExecutionId);

            if (updated > 0) {
                logger.info("✓ Sync status updated: STOPPED (Job Execution ID: {})", jobExecutionId);
                logger.info("Processed {} documents ({} successful, {} failed) before stopping",
                    totalProcessed, successful, failed);
                logger.info("Restart is allowed for stopped sync executions");
            } else {
                logger.warn("⚠ UPDATE affected 0 rows for Job Execution ID: {}", jobExecutionId);
            }

        } catch (Exception e) {
            logger.error("Failed to record sync stopped: {}", e.getMessage());
        }
    }

    /**
     * Get current sync status
     */
    public SyncStatus getCurrentStatus() {
        init();

        try {
            String sql = selectTop1() + " *\n" +
                "FROM DMS_SYNC_STATUS\n" +
                "WHERE JOB_NAME = ?\n" +
                "ORDER BY ID DESC" + fetchFirst1();

            List<SyncStatus> statuses = jdbcTemplate.query(sql, new SyncStatusRowMapper(), JOB_NAME);
            return statuses.isEmpty() ? null : statuses.get(0);

        } catch (Exception e) {
            logger.error("Error retrieving sync status: {}", e.getMessage());
            return null;
        }
    }

    /**
     * Sync Status DTO
     */
    public static class SyncStatus {
        private Integer id;
        private String jobName;
        private Long jobExecutionId;
        private String syncStatus;
        private Date startTime;
        private Date endTime;
        private Integer durationSeconds;
        private Integer totalDocuments;
        private Integer successfulDocuments;
        private Integer failedDocuments;
        private Integer totalChunks;
        private Long lastProcessedDmsn;
        private String lastProcessedBusinessUnit;
        private String errorMessage;

        // Getters and setters
        public Integer getId() { return id; }
        public void setId(Integer id) { this.id = id; }

        public String getJobName() { return jobName; }
        public void setJobName(String jobName) { this.jobName = jobName; }

        public Long getJobExecutionId() { return jobExecutionId; }
        public void setJobExecutionId(Long jobExecutionId) { this.jobExecutionId = jobExecutionId; }

        public String getSyncStatus() { return syncStatus; }
        public void setSyncStatus(String syncStatus) { this.syncStatus = syncStatus; }

        public Date getStartTime() { return startTime; }
        public void setStartTime(Date startTime) { this.startTime = startTime; }

        public Date getEndTime() { return endTime; }
        public void setEndTime(Date endTime) { this.endTime = endTime; }

        public Integer getDurationSeconds() { return durationSeconds; }
        public void setDurationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; }

        public Integer getTotalDocuments() { return totalDocuments; }
        public void setTotalDocuments(Integer totalDocuments) { this.totalDocuments = totalDocuments; }

        public Integer getSuccessfulDocuments() { return successfulDocuments; }
        public void setSuccessfulDocuments(Integer successfulDocuments) { this.successfulDocuments = successfulDocuments; }

        public Integer getFailedDocuments() { return failedDocuments; }
        public void setFailedDocuments(Integer failedDocuments) { this.failedDocuments = failedDocuments; }

        public Integer getTotalChunks() { return totalChunks; }
        public void setTotalChunks(Integer totalChunks) { this.totalChunks = totalChunks; }

        public Long getLastProcessedDmsn() { return lastProcessedDmsn; }
        public void setLastProcessedDmsn(Long lastProcessedDmsn) { this.lastProcessedDmsn = lastProcessedDmsn; }

        public String getLastProcessedBusinessUnit() { return lastProcessedBusinessUnit; }
        public void setLastProcessedBusinessUnit(String lastProcessedBusinessUnit) {
            this.lastProcessedBusinessUnit = lastProcessedBusinessUnit;
        }

        public String getErrorMessage() { return errorMessage; }
        public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    }

    /**
     * Row mapper for sync status
     */
    private static class SyncStatusRowMapper implements RowMapper<SyncStatus> {
        @Override
        public SyncStatus mapRow(ResultSet rs, int rowNum) throws SQLException {
            SyncStatus status = new SyncStatus();
            status.setId(rs.getInt("ID"));
            status.setJobName(rs.getString("JOB_NAME"));
            status.setJobExecutionId(rs.getLong("JOB_EXECUTION_ID"));
            status.setSyncStatus(rs.getString("SYNC_STATUS"));
            status.setStartTime(rs.getTimestamp("START_TIME"));
            status.setEndTime(rs.getTimestamp("END_TIME"));
            status.setDurationSeconds(rs.getInt("DURATION_SECONDS"));
            status.setTotalDocuments(rs.getInt("TOTAL_DOCUMENTS_PROCESSED"));
            status.setSuccessfulDocuments(rs.getInt("SUCCESSFUL_DOCUMENTS"));
            status.setFailedDocuments(rs.getInt("FAILED_DOCUMENTS"));
            status.setTotalChunks(rs.getInt("TOTAL_CHUNKS_CREATED"));
            status.setLastProcessedDmsn(rs.getLong("LAST_PROCESSED_DMSN"));
            status.setLastProcessedBusinessUnit(rs.getString("LAST_PROCESSED_BUSINESS_UNIT"));
            status.setErrorMessage(rs.getString("ERROR_MESSAGE"));
            return status;
        }
    }
}
