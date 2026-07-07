package com.tiptech.tipqaweb.controller;

import com.tiptech.dela.batch.CheckpointManager;
import com.tiptech.dela.batch.DMSSyncStatusManager;
import com.tiptech.dela.repository.DelaSkippedDocumentRepository;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.BatchStatus;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobExecution;
import org.springframework.batch.core.JobInstance;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.StepExecution;
import org.springframework.batch.core.explore.JobExplorer;
import org.springframework.batch.core.launch.JobExecutionNotRunningException;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.batch.core.launch.JobOperator;
import org.springframework.batch.core.launch.NoSuchJobExecutionException;
import org.springframework.batch.core.repository.JobExecutionAlreadyRunningException;
import org.springframework.batch.core.repository.JobInstanceAlreadyCompleteException;
import org.springframework.batch.core.repository.JobRestartException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.sql.Timestamp;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * DmsBatchController
 *
 * Dedicated REST controller for DMS Vector Sync Batch Job management.
 * This controller provides endpoints to start, monitor, and manage the
 * one-time sync batch job that exports TIP DMS documents into the SQLite vector database.
 *
 * Task 2536144: One-time sync: Export TIP DMS documents into SQLite vector DB
 *
 * Endpoints:
 * - POST   /sm/dela/admin/batch/start              - Start the DMS Vector Sync batch job
 * - POST   /sm/dela/admin/batch/stop               - Stop running DMS Vector Sync batch job (Task 2577997)
 * - GET    /sm/dela/admin/batch/can-start          - Check if sync can be started (pre-flight)
 * - GET    /sm/dela/admin/batch/status             - Get status of most recent job execution
 * - GET    /sm/dela/admin/batch/execution/{id}     - Get details of specific job execution
 * - GET    /sm/dela/admin/batch/executions?count=N - List recent job executions
 * - GET    /sm/dela/admin/batch/skipped-documents  - Get list of failed/skipped documents (Task 2568750)
 * - POST   /sm/dela/admin/batch/retry-skipped      - Retry all pending skipped documents (Task 2568750)
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@RestController
@RequestMapping("/sm/dela/admin/batch")
public class DmsBatchController {

    private static final Logger logger = LogManager.getLogger(DmsBatchController.class);

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private JobLauncher jobLauncher;

    @Autowired
    @org.springframework.beans.factory.annotation.Qualifier("dmsVectorSyncJob")
    private org.springframework.batch.core.Job dmsVectorSyncJob;

    @Autowired
    private org.springframework.batch.core.explore.JobExplorer jobExplorer;

    @Autowired
    private org.springframework.batch.core.launch.JobOperator jobOperator;

    @Autowired
    private com.tiptech.dela.batch.DMSSyncStatusManager syncStatusManager;

    @Autowired
    private com.tiptech.dela.batch.CheckpointManager checkpointManager;

    @Autowired
    private com.tiptech.dela.repository.DelaSkippedDocumentRepository skippedDocRepository;

    @Autowired
    private com.tiptech.tipqadatamodel.dao.GSetupDAO gSetupDAO;

    @Autowired
    private org.hibernate.SessionFactory sessionFactory;

    @Autowired
    private com.tiptech.dela.service.DelaAutoSchedulerService delaAutoSchedulerService;

    @Autowired
    @org.springframework.beans.factory.annotation.Qualifier("dataSource")
    private javax.sql.DataSource tipDataSource;

    /** SQLite database path from dela.properties — same path used by DelaSQLiteRepository. */
    @org.springframework.beans.factory.annotation.Value("${dela.sqlite.path:C:/Program Files/TIP Technologies, Inc/TIPWEB/dela/dela.db}")
    private String sqliteDatabasePath;

    /**
     * Install-time DELA enabled flag from dela.properties.
     * Source of truth for "is DELA installed in this TIPQA build".
     * Used by guard methods to reject batch/scheduler operations when the installer
     * was run with No, preventing back-door enablement via direct endpoint calls.
     */
    @org.springframework.beans.factory.annotation.Value("${dela.enabled:false}")
    private boolean delaEnabledFromProperties;

    /** Lazily-created JdbcTemplate for the TIP main datasource (Oracle or SQL Server). */
    private org.springframework.jdbc.core.JdbcTemplate tipJdbcTemplate() {
        return new org.springframework.jdbc.core.JdbcTemplate(tipDataSource);
    }

    /**
     * Count documents actually indexed in dela_documents SQLite table,
     * excluding stale rows for documents that are currently PENDING-failed.
     *
     * Problem with plain COUNT(*): when a document that was previously indexed
     * fails on a subsequent run, DMSDocumentWriter records the failure in
     * dela_skipped_documents (retry_status=PENDING) but does NOT delete the
     * document's old row from dela_documents.  This leaves a stale row that
     * inflates the count (e.g. "145 of 145" when only 142 are correctly indexed).
     *
     * Fix: exclude any (dmsn, business_unit) pair that has an active PENDING
     * failure in dela_skipped_documents — these rows represent failed docs whose
     * stale data should not be counted as "successfully indexed".
     *
     * Uses a direct JDBC connection (not the Spring-managed bean) to avoid any
     * autowiring / lazy-init ordering issues in the servlet context.
     * WAL mode + busy_timeout ensure the read succeeds even while writer threads are active.
     */
    private long getIndexedDocumentCount() {
        return getIndexedDocumentCount(null);
    }

    /**
     * Per-run variant: count documents whose last_modified is on or after the given
     * job start time.  This is the correct progress-bar numerator for a re-index — it
     * starts at 0 for every new job and grows as the writer upserts each document
     * (saveDocumentMetadata bumps last_modified = CURRENT_TIMESTAMP on every INSERT
     * OR REPLACE, so docs touched in the current run are easily distinguishable from
     * those left over from previous runs).
     *
     * Why this matters: dela_documents uses INSERT OR REPLACE, so re-indexing the
     * same docs does NOT change COUNT(*).  Without a date filter, a freshly started
     * re-index inherits the previous run's cumulative count (e.g. "148 of 151" =
     * 98% before any work has been done in the new run).
     *
     * Timezone safety: SQLite stores CURRENT_TIMESTAMP as UTC TEXT.  jobStartTime is
     * LocalDateTime in JVM zone.  Both sides are normalized to UTC epoch seconds via
     * strftime('%s', ...) and atZone(systemDefault()).toEpochSecond().
     *
     * Pass null to get the cumulative count (legacy behavior — used for retry jobs
     * where the small per-run set would yield a misleading display like "3 of 151").
     */
    private long getIndexedDocumentCount(java.time.LocalDateTime jobStartTime) {
        String jdbcUrl = "jdbc:sqlite:" + sqliteDatabasePath;
        logger.debug("Querying indexed document count from SQLite: {} (jobStartTime={})", jdbcUrl, jobStartTime);

        // Exclude PENDING-failed stale rows (a doc that failed in a previous run may
        // still have an old row in dela_documents — must not count as "indexed").
        final String pendingExclusion =
            " WHERE NOT EXISTS (" +
            "   SELECT 1 FROM dela_skipped_documents dsd " +
            "   WHERE dsd.dmsn = dd.dmsn " +
            "   AND dsd.business_unit = dd.business_unit " +
            "   AND dsd.retry_status = 'PENDING'" +
            " )";

        try (java.sql.Connection conn = java.sql.DriverManager.getConnection(jdbcUrl)) {
            try (java.sql.Statement pragma = conn.createStatement()) {
                pragma.execute("PRAGMA journal_mode=WAL");
                pragma.execute("PRAGMA busy_timeout=5000");
            }

            if (jobStartTime == null) {
                try (java.sql.Statement stmt = conn.createStatement();
                     java.sql.ResultSet rs = stmt.executeQuery(
                         "SELECT COUNT(*) FROM dela_documents dd" + pendingExclusion)) {
                    long count = rs.next() ? rs.getLong(1) : 0L;
                    logger.debug("Cumulative indexed document count = {}", count);
                    return count;
                }
            }

            long startEpochSecs = jobStartTime.atZone(java.time.ZoneId.systemDefault()).toEpochSecond();
            String sql = "SELECT COUNT(*) FROM dela_documents dd" + pendingExclusion +
                " AND CAST(strftime('%s', dd.last_modified) AS INTEGER) >= ?";
            try (java.sql.PreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setLong(1, startEpochSecs);
                try (java.sql.ResultSet rs = ps.executeQuery()) {
                    long count = rs.next() ? rs.getLong(1) : 0L;
                    logger.debug("Per-run indexed document count (since {} = epoch {}) = {}",
                        jobStartTime, startEpochSecs, count);
                    return count;
                }
            }
        } catch (Exception e) {
            logger.warn("Could not query indexed document count from SQLite [{}]: {} - {}",
                jdbcUrl, e.getClass().getSimpleName(), e.getMessage());
            return 0L;
        }
    }

    /**
     * Return file_name and last_modified timestamp of the most recently indexed document.
     *
     * Uses last_modified (not indexed_date — that column may not exist in databases
     * created before it was added to the schema; last_modified is always present and
     * is set to CURRENT_TIMESTAMP by saveDocumentMetadata on every insert/replace).
     * ORDER BY rowid DESC gives the physically last row written, which is the correct
     * "most recently indexed" document regardless of wall-clock ordering.
     * Returns a two-entry map {"fileName", "indexedAt"} or empty map on failure/empty table.
     */
    private java.util.Map<String, Object> getLastIndexedDocument() {
        String jdbcUrl = "jdbc:sqlite:" + sqliteDatabasePath;
        try (java.sql.Connection conn = java.sql.DriverManager.getConnection(jdbcUrl);
             java.sql.Statement stmt = conn.createStatement()) {

            stmt.execute("PRAGMA journal_mode=WAL");
            stmt.execute("PRAGMA busy_timeout=5000");

            // Use strftime('%s', ...) to convert last_modified to Unix epoch seconds.
            // SQLite stores CURRENT_TIMESTAMP as TEXT ("YYYY-MM-DD HH:MM:SS"), which causes
            // JDBC getTimestamp() to throw on some driver versions.  strftime avoids that
            // entirely and returns a plain INTEGER we can reliably read with getLong().
            try (java.sql.ResultSet rs = stmt.executeQuery(
                    "SELECT file_name, CAST(strftime('%s', last_modified) AS INTEGER) AS ts_epoch " +
                    "FROM dela_documents ORDER BY rowid DESC LIMIT 1")) {
                if (rs.next()) {
                    java.util.Map<String, Object> result = new java.util.HashMap<>();
                    result.put("fileName", rs.getString("file_name"));
                    long epochSecs = rs.getLong("ts_epoch");
                    result.put("indexedAt",
                        epochSecs > 0 ? new java.sql.Timestamp(epochSecs * 1000L) : null);
                    return result;
                }
            }
        } catch (Exception e) {
            logger.warn("Could not query last indexed document from SQLite [{}]: {} - {}",
                jdbcUrl, e.getClass().getSimpleName(), e.getMessage());
        }
        return java.util.Collections.emptyMap();
    }

    /**
     * Count PENDING records in dela_skipped_documents (ground-truth failed-document count).
     *
     * Spring Batch's step-level skipCount only tracks skips that happened in the
     * CURRENT job execution via the official fault-tolerance path.  Documents that
     * failed in previous executions, or failed inside the writer's internal catch
     * block, are not reflected there.  dela_skipped_documents.retry_status='PENDING'
     * is the authoritative list of documents that still need attention.
     */
    private long getPendingSkippedCount() {
        String jdbcUrl = "jdbc:sqlite:" + sqliteDatabasePath;
        try (java.sql.Connection conn = java.sql.DriverManager.getConnection(jdbcUrl);
             java.sql.Statement stmt = conn.createStatement()) {

            stmt.execute("PRAGMA journal_mode=WAL");
            stmt.execute("PRAGMA busy_timeout=5000");

            try (java.sql.ResultSet rs = stmt.executeQuery(
                    "SELECT COUNT(*) FROM dela_skipped_documents WHERE retry_status = 'PENDING'")) {
                return rs.next() ? rs.getLong(1) : 0L;
            }
        } catch (Exception e) {
            logger.warn("Could not query pending skipped count from SQLite [{}]: {} - {}",
                jdbcUrl, e.getClass().getSimpleName(), e.getMessage());
            return 0L;
        }
    }

    /**
     * Count PENDING failures scoped to a specific job execution.
     * Used for the UI progress denominator — avoids stale PENDING rows from previous
     * runs inflating the denominator (e.g. "5 of 8" when 3 failures are from an old run).
     */
    private long getPendingSkippedCount(Long jobExecutionId) {
        if (jobExecutionId == null) return 0L;
        String jdbcUrl = "jdbc:sqlite:" + sqliteDatabasePath;
        try (java.sql.Connection conn = java.sql.DriverManager.getConnection(jdbcUrl);
             java.sql.Statement pragmaStmt = conn.createStatement();
             java.sql.PreparedStatement ps = conn.prepareStatement(
                 "SELECT COUNT(*) FROM dela_skipped_documents " +
                 "WHERE retry_status = 'PENDING' AND job_execution_id = ?")) {

            pragmaStmt.execute("PRAGMA journal_mode=WAL");
            pragmaStmt.execute("PRAGMA busy_timeout=5000");
            ps.setLong(1, jobExecutionId);
            try (java.sql.ResultSet rs = ps.executeQuery()) {
                return rs.next() ? rs.getLong(1) : 0L;
            }
        } catch (Exception e) {
            logger.warn("Could not query current-run failed count from SQLite [{}]: {} - {}",
                jdbcUrl, e.getClass().getSimpleName(), e.getMessage());
            return 0L;
        }
    }

    /**
     * Count total REL documents available for indexing.
     * Standard SQL — compatible with both Oracle and SQL Server.
     */
    private long getTotalRelDocumentCount() {
        try {
            Long count = tipJdbcTemplate().queryForObject(
                "SELECT COUNT(*) FROM DM_DOCUMENT WHERE DM_STATUS = 'REL' AND FILENAME IS NOT NULL",
                Long.class);
            return count != null ? count : 0L;
        } catch (Exception e) {
            logger.warn("Could not query total document count: {}", e.getMessage());
            return 0L;
        }
    }

    /**
     * Count DM_DOCUMENT rows that match the active indexing filter from G_SETUP.
     *
     * This is the correct progress-bar denominator because it reflects exactly
     * what DMSDocumentReader will process — unlike step.readCount (which grows
     * chunk-by-chunk during a run) or totalDocumentsInDB (always the full REL
     * count, which is wrong for date-filtered modes).
     *
     * - "all" (or null/unknown): all REL docs — same as getTotalRelDocumentCount()
     * - "fromDate" / "newOnly":  REL docs WHERE DATE_RELEASED >= INDEX_START_DATE
     *
     * Falls back to getTotalRelDocumentCount() on any error or missing config.
     */
    private long getScopeFilteredTotal() {
        try {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup == null) {
                logger.debug("G_SETUP not found for scope total - falling back to full REL count");
                return getTotalRelDocumentCount();
            }

            String indexingOption = gSetup.getIndexingOption();
            String indexStartDateStr = gSetup.getIndexStartDate();

            // Build dynamic SQL — same filters as DMSDocumentReader
            // JMW-0006: Must INNER JOIN DM_TYPE with INCLUDE_IN_DELA = 'Y' to mirror the reader SQL
            // exactly. Without this join the count includes docs whose DM_TYPE opts out of DELA,
            // causing the UI denominator to be larger than the number of docs the reader will fetch.
            StringBuilder sql = new StringBuilder(
                "SELECT COUNT(*) FROM DM_DOCUMENT d " +
                "INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT " +
                "WHERE d.DM_STATUS IN ('REL','OBS') AND d.FILENAME IS NOT NULL AND dt.INCLUDE_IN_DELA = 'Y'");
            List<Object> params = new ArrayList<>();

            // Date-scope filter — mirrors DMSDocumentReader logic exactly
            if ("newOnly".equalsIgnoreCase(indexingOption)) {
                // For newOnly, always use start of today at query time — same as DMSDocumentReader.
                // INDEX_START_DATE from G_SETUP is intentionally ignored: it is stale by design
                // because initializeDefaults() sets the option programmatically without updating it.
                java.util.Calendar cal = java.util.Calendar.getInstance();
                cal.set(java.util.Calendar.HOUR_OF_DAY, 0);
                cal.set(java.util.Calendar.MINUTE, 0);
                cal.set(java.util.Calendar.SECOND, 0);
                cal.set(java.util.Calendar.MILLISECOND, 0);
                sql.append(" AND d.DATE_RELEASED >= ?");
                params.add(new java.sql.Timestamp(cal.getTimeInMillis()));
                logger.debug("  newOnly scope: using today's start-of-day: {}",
                    new java.text.SimpleDateFormat("MM/dd/yyyy").format(cal.getTime()));
            } else if ("fromDate".equalsIgnoreCase(indexingOption)
                    && indexStartDateStr != null && !indexStartDateStr.trim().isEmpty()) {
                java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("MM/dd/yyyy");
                sdf.setLenient(false);
                java.util.Date startDate = sdf.parse(indexStartDateStr.trim());
                sql.append(" AND d.DATE_RELEASED >= ?");
                params.add(new java.sql.Timestamp(startDate.getTime()));
            }

            // Document-type filter (mirrors DMSDocumentReader.parseDocumentTypesToExtensions)
            List<String> allowedExtensions = parseDocumentTypesToExtensions(gSetup.getDocumentTypes());
            if (allowedExtensions != null && !allowedExtensions.isEmpty()) {
                sql.append(" AND (");
                for (int i = 0; i < allowedExtensions.size(); i++) {
                    if (i > 0) sql.append(" OR ");
                    sql.append("LOWER(d.FILENAME) LIKE ?");
                    params.add(allowedExtensions.get(i));
                }
                sql.append(")");
            }

            Long count = tipJdbcTemplate().queryForObject(sql.toString(), Long.class, params.toArray());
            long result = count != null ? count : 0L;
            logger.debug("Scope-filtered total (option={}, docTypes={}): {}",
                indexingOption, gSetup.getDocumentTypes(), result);
            return result;

        } catch (Exception e) {
            logger.warn("Could not compute scope-filtered total, falling back to full REL count: {}", e.getMessage());
            return getTotalRelDocumentCount();
        }
    }

    /**
     * Parse G_SETUP.DOCUMENT_TYPES JSON into LIKE patterns for SQL filtering.
     * Mirrors DMSDocumentReader.parseDocumentTypesToExtensions() exactly.
     * Returns null when no filter should be applied (all file types).
     */
    private List<String> parseDocumentTypesToExtensions(String documentTypesJson) {
        if (documentTypesJson == null || documentTypesJson.trim().isEmpty()) {
            return null;
        }
        String cleaned = documentTypesJson.trim().replaceAll("[\\[\\]\"'\\s]", "");
        if (cleaned.isEmpty() || cleaned.equals("null")) {
            return null;
        }
        List<String> extensions = new ArrayList<>();
        for (String rawType : cleaned.split(",")) {
            String type = rawType.trim().toLowerCase();
            if (type.isEmpty()) continue;
            switch (type) {
                case "pdf":
                    extensions.add("%.pdf");
                    break;
                case "word":
                    extensions.add("%.doc");
                    extensions.add("%.docx");
                    extensions.add("%.odt");
                    extensions.add("%.rtf");
                    extensions.add("%.txt");
                    break;
                case "spreadsheets":
                case "excel": // backward-compat: old DB records stored as "excel"
                    extensions.add("%.xls");
                    extensions.add("%.xlsx");
                    extensions.add("%.ods");
                    extensions.add("%.csv");
                    break;
                case "presentations":
                case "powerpoint": // backward-compat: old DB records stored as "powerpoint"
                    extensions.add("%.ppt");
                    extensions.add("%.pptx");
                    extensions.add("%.odp");
                    break;
                case "images":
                    extensions.add("%.jpg");
                    extensions.add("%.jpeg");
                    extensions.add("%.png");
                    extensions.add("%.gif");
                    extensions.add("%.bmp");
                    extensions.add("%.tif");
                    extensions.add("%.tiff");
                    break;
                case "text": // backward-compat: old DB records stored as "text"
                    extensions.add("%.txt");
                    extensions.add("%.csv");
                    break;
                default:
                    logger.warn("Unknown document type '{}' in DOCUMENT_TYPES — skipping", type);
            }
        }
        return extensions.isEmpty() ? null : extensions;
    }

    /**
     * Start or restart the DMS Vector Sync batch job
     * POST /sm/dela/admin/batch/start?restart=true
     *
     * This endpoint starts the one-time sync job that exports all TIP DMS documents
     * into the SQLite vector database. The job includes:
     * - Reading documents from DM_DOCUMENT table
     * - Extracting text content from files
     * - Chunking large documents
     * - Generating embeddings via configured AI provider
     * - Writing to SQLite vector database
     * - Checkpointing for resume capability
     *
     * Task 2591407: Restart Support
     * - If restart=true AND a STOPPED job exists → Restart from checkpoint
     * - If restart=false OR no stopped job → Start new job from beginning
     * - Restart is ONLY allowed for STOPPED jobs (not FAILED, COMPLETED, etc.)
     *
     * Safety Mechanisms:
     * - Checks dms.sync.enabled property flag
     * - Checks DMS_SYNC_STATUS table for previous successful completion
     * - Prevents concurrent executions
     *
     * Example:
     * curl -X POST http://localhost:8080/TipQAWeb/sm/dela/admin/batch/start
     * curl -X POST "http://localhost:8080/TipQAWeb/sm/dela/admin/batch/start?restart=true"
     *
     * @param restart If true, attempt to restart most recent STOPPED job from checkpoint
     * @return Job execution details with jobExecutionId, status, and timestamps
     */
    @RequestMapping(value = "/start", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> startBatchJob(
            @RequestParam(name = "restart", defaultValue = "false") boolean restart,
            HttpServletRequest request) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DMS Vector Sync Batch Job - {} Request", restart ? "RESTART" : "START");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("User: {}", userInfo.getLoginId());
        logger.info("Remote Address: {}", request.getRemoteAddr());
        logger.info("Restart requested: {}", restart);

        // Defense-in-depth: reject if DELA was not enabled at install time
        ResponseEntity<Map<String, Object>> guard = guardDelaInstalled();
        if (guard != null) {
            logger.info("═══════════════════════════════════════════════════════════════");
            return guard;
        }

        // Task 2591407: Check if restart requested and stopped job exists
        if (restart) {
            Long stoppedJobId = findStoppedJobExecution();

            if (stoppedJobId != null) {
                logger.info("Found STOPPED job execution: {} - restarting from checkpoint", stoppedJobId);
                return restartStoppedJob(stoppedJobId);
            } else {
                logger.warn("Restart requested but no STOPPED job found - will start new job instead");
            }
        }

        // Check if sync is allowed (property flag + database status check)
        /*if (!syncStatusManager.isSyncAllowed()) {
            String blockingReason = syncStatusManager.getBlockingReason();
            logger.warn("❌ Sync execution blocked: {}", blockingReason);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(createErrorResponse("SYNC_BLOCKED", blockingReason));
        }*/

        // Task 2591407: Smart checkpoint reset for fresh job start
        // Reset checkpoint unless this is an explicit restart of a STOPPED job.
        // STOPPED is intentionally excluded so that "restart=true" can resume from checkpoint.
        // All other terminal states (COMPLETED, FAILED, NOT_STARTED, null) trigger a fresh start.
        if (!restart) {
            String lastStatus = syncStatusManager.getLastSyncStatus();

            if (lastStatus == null ||
                "COMPLETED".equals(lastStatus) ||
                "FAILED".equals(lastStatus) ||
                "NOT_STARTED".equals(lastStatus) ||
                "STOPPED".equals(lastStatus)) {

                logger.info("Fresh job start detected (last status: {}) - resetting checkpoint",
                    lastStatus != null ? lastStatus : "none");
                checkpointManager.resetCheckpoint();
            } else {
                // Only IN_PROGRESS reaches here — preserving checkpoint for already-running job
                logger.info("Continuing with existing checkpoint (last status: {})", lastStatus);
            }
        } else {
            logger.info("Restart mode - preserving checkpoint from stopped job");
        }

        try {
            // Create job parameters with timestamp to ensure unique execution
            org.springframework.batch.core.JobParameters jobParameters =
                new org.springframework.batch.core.JobParametersBuilder()
                .addLong("startTime", System.currentTimeMillis())
                .addString("triggeredBy", "REST_API")
                .addString("triggeredByUser", userInfo.getLoginId())
                .toJobParameters();

            logger.info("Launching DMS Vector Sync Job...");
            logger.info("Job Parameters: {}", jobParameters);

            // Launch the job asynchronously
            org.springframework.batch.core.JobExecution jobExecution =
                jobLauncher.run(dmsVectorSyncJob, jobParameters);

            logger.info("✓ Job launched successfully!");
            logger.info("Job Execution ID: {}", jobExecution.getId());
            logger.info("Job Instance ID: {}", jobExecution.getJobInstance().getId());
            logger.info("Initial Status: {}", jobExecution.getStatus());

            // Record sync start in DMS_SYNC_STATUS table
            syncStatusManager.recordSyncStart(jobExecution.getId());

            // Build response
            Map<String, Object> response = new HashMap<>();
            response.put("status", "STARTED");
            response.put("message", "DMS Vector Sync job started successfully");
            response.put("jobExecutionId", jobExecution.getId());
            response.put("jobInstanceId", jobExecution.getJobInstance().getId());
            response.put("startTime", jobExecution.getStartTime() != null ?
                java.sql.Timestamp.valueOf(jobExecution.getStartTime()).getTime() : null);
            response.put("jobStatus", jobExecution.getStatus().toString());
            response.put("triggeredBy", userInfo.getLoginId());

            logger.info("═══════════════════════════════════════════════════════════════");

            return ResponseEntity.ok(response);

        } catch (org.springframework.batch.core.repository.JobExecutionAlreadyRunningException e) {
            logger.warn("❌ Job is already running");
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_ALREADY_RUNNING", "Job is already running. Please wait for it to complete."));

        } catch (org.springframework.batch.core.repository.JobRestartException e) {
            logger.warn("❌ Job restart failed: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_RESTART_FAILED", "Job restart failed: " + e.getMessage()));

        } catch (org.springframework.batch.core.repository.JobInstanceAlreadyCompleteException e) {
            logger.warn("❌ Job instance already complete");
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_ALREADY_COMPLETE", "Job instance already completed. A new execution is not allowed."));

        } catch (Exception e) {
            logger.error("❌ Failed to start job", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("JOB_START_FAILED", "Failed to start job: " + e.getMessage()));
        }
    }

    /**
     * Stop the running DMS Vector Sync batch job
     * POST /sm/dela/admin/batch/stop?jobExecutionId={id}
     *
     * This endpoint gracefully stops a running batch job execution.
     * The stop is graceful - the current chunk will complete processing
     * before the job terminates.
     *
     * Task 2577997: Implement REST API endpoint to stop running DMS Vector Sync batch job
     *
     * Parameters:
     * - jobExecutionId (optional): Specific job execution ID to stop.
     *   If not provided, stops the most recent running job.
     *
     * Stop Behavior:
     * - Current chunk completes processing (graceful shutdown)
     * - Checkpoint is saved with progress before stopping
     * - Job status changes to STOPPED
     * - Stopped jobs can be restarted later from checkpoint
     *
     * Example:
     * curl -X POST http://localhost:8080/TipQAWeb/sm/dela/admin/batch/stop
     * curl -X POST "http://localhost:8080/TipQAWeb/sm/dela/admin/batch/stop?jobExecutionId=123"
     *
     * @param jobExecutionId Optional job execution ID to stop
     * @return Stop request status and job execution details
     */
    @RequestMapping(value = "/stop", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> stopBatchJob(
            @RequestParam(name = "jobExecutionId", required = false) Long jobExecutionId,
            HttpServletRequest request) {

        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DMS Vector Sync Batch Job - STOP Request");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("User: {}", userInfo.getLoginId());
        logger.info("Remote Address: {}", request.getRemoteAddr());
        logger.info("Requested Job Execution ID: {}", jobExecutionId != null ? jobExecutionId : "AUTO (latest running)");

        // Defense-in-depth: reject if DELA was not enabled at install time
        ResponseEntity<Map<String, Object>> guard = guardDelaInstalled();
        if (guard != null) {
            logger.info("═══════════════════════════════════════════════════════════════");
            return guard;
        }

        try {
            // If no jobExecutionId provided, find the most recent running job
            if (jobExecutionId == null) {
                logger.info("No job execution ID provided - searching for running job...");
                jobExecutionId = findRunningJobExecution();

                if (jobExecutionId == null) {
                    logger.warn("❌ No running job execution found");
                    logger.info("═══════════════════════════════════════════════════════════════");
                    return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("NO_RUNNING_JOB",
                            "No running job execution found. Use /status to check current job state."));
                }

                logger.info("✓ Found running job execution: {}", jobExecutionId);
            }

            // Verify the job execution exists and get its current status
            org.springframework.batch.core.JobExecution jobExecution = jobExplorer.getJobExecution(jobExecutionId);

            if (jobExecution == null) {
                logger.warn("❌ Job execution not found: {}", jobExecutionId);
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(createErrorResponse("EXECUTION_NOT_FOUND",
                        "Job execution not found: " + jobExecutionId));
            }

            // Check if job is in a stoppable state
            org.springframework.batch.core.BatchStatus currentStatus = jobExecution.getStatus();
            logger.info("Current job status: {}", currentStatus);

            if (!currentStatus.isRunning()) {
                logger.warn("❌ Job is not running. Current status: {}", currentStatus);
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(createErrorResponse("JOB_NOT_RUNNING",
                        "Job is not running. Current status: " + currentStatus +
                        ". Only running jobs can be stopped."));
            }

            // Request graceful stop
            logger.info("Sending stop request to job execution: {}", jobExecutionId);
            boolean stopRequested = jobOperator.stop(jobExecutionId);

            if (stopRequested) {
                logger.info("✓ Stop request sent successfully");
                logger.info("Job will complete current chunk before stopping gracefully");

                // Build response
                Map<String, Object> response = new HashMap<>();
                response.put("status", "STOP_REQUESTED");
                response.put("message", "Stop request sent to job execution " + jobExecutionId);
                response.put("jobExecutionId", jobExecutionId);
                response.put("currentStatus", "STOPPING");
                response.put("note", "Job will complete current chunk before stopping gracefully. " +
                                     "Checkpoint will be saved and job can be restarted later.");
                response.put("stoppedBy", userInfo.getLoginId());
                response.put("timestamp", new java.util.Date());

                logger.info("═══════════════════════════════════════════════════════════════");

                return ResponseEntity.ok(response);

            } else {
                logger.warn("❌ Failed to send stop request (jobOperator.stop returned false)");
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("STOP_REQUEST_FAILED",
                        "Failed to send stop request to job execution " + jobExecutionId));
            }

        } catch (org.springframework.batch.core.launch.NoSuchJobExecutionException e) {
            logger.warn("❌ Job execution not found: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createErrorResponse("EXECUTION_NOT_FOUND",
                    "Job execution not found: " + e.getMessage()));

        } catch (org.springframework.batch.core.launch.JobExecutionNotRunningException e) {
            logger.warn("❌ Job is not running: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_NOT_RUNNING",
                    "Job is not in a running state: " + e.getMessage()));

        } catch (Exception e) {
            logger.error("❌ Failed to stop job", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("STOP_FAILED",
                    "Failed to stop job: " + e.getMessage()));
        }
    }

    /**
     * Find the most recent running job execution
     *
     * @return Job execution ID of running job, or null if no running job found
     */
    private Long findRunningJobExecution() {
        try {
            // Get recent job instances
            List<org.springframework.batch.core.JobInstance> jobInstances =
                jobExplorer.findJobInstancesByJobName("dmsVectorSyncJob", 0, 10);

            // Search for a running execution
            for (org.springframework.batch.core.JobInstance jobInstance : jobInstances) {
                List<org.springframework.batch.core.JobExecution> executions =
                    jobExplorer.getJobExecutions(jobInstance);

                // Check executions in reverse order (most recent first)
                for (int i = executions.size() - 1; i >= 0; i--) {
                    org.springframework.batch.core.JobExecution execution = executions.get(i);
                    if (execution.getStatus().isRunning()) {
                        logger.info("Found running job execution: {} (status: {})",
                            execution.getId(), execution.getStatus());
                        return execution.getId();
                    }
                }
            }

            logger.info("No running job execution found");
            return null;

        } catch (Exception e) {
            logger.error("Error searching for running job execution", e);
            return null;
        }
    }

    /**
     * Find the most recent STOPPED job execution
     *
     * Task 2591407: Restart stopped batch job
     *
     * IMPORTANT: Only searches for STOPPED status (not FAILED, COMPLETED, etc.)
     * This ensures restart is only triggered for jobs that were gracefully stopped
     * and have valid checkpoints for resumption.
     *
     * @return Job execution ID of most recent stopped job, or null if none found
     */
    private Long findStoppedJobExecution() {
        try {
            logger.info("Searching for STOPPED job execution...");

            // Get recent job instances
            List<org.springframework.batch.core.JobInstance> jobInstances =
                jobExplorer.findJobInstancesByJobName("dmsVectorSyncJob", 0, 10);

            // Search for a STOPPED execution
            for (org.springframework.batch.core.JobInstance jobInstance : jobInstances) {
                List<org.springframework.batch.core.JobExecution> executions =
                    jobExplorer.getJobExecutions(jobInstance);

                // Check executions in reverse order (most recent first)
                for (int i = executions.size() - 1; i >= 0; i--) {
                    org.springframework.batch.core.JobExecution execution = executions.get(i);

                    // CRITICAL: Only restart if status is STOPPED
                    if (execution.getStatus() == org.springframework.batch.core.BatchStatus.STOPPED) {
                        logger.info("✓ Found STOPPED job execution: {} (stopped at: {})",
                            execution.getId(), execution.getEndTime());
                        return execution.getId();
                    }
                }
            }

            logger.info("No STOPPED job execution found");
            return null;

        } catch (Exception e) {
            logger.error("Error searching for stopped job execution", e);
            return null;
        }
    }

    /**
     * Restart a stopped job execution from checkpoint
     *
     * Task 2591407: Restart stopped batch job
     *
     * This method uses JobOperator.restart() to resume a stopped job from its last checkpoint.
     * Spring Batch will automatically:
     * - Read the checkpoint data (last processed DMSN, Business Unit)
     * - Skip already-processed items
     * - Continue processing from where it stopped
     *
     * CRITICAL VALIDATION: Only allows restart if job status is STOPPED.
     * Jobs in other states (FAILED, COMPLETED, RUNNING, etc.) cannot be restarted.
     *
     * @param stoppedJobExecutionId The job execution ID that was stopped
     * @return Response with restart status and new execution details
     */
    private ResponseEntity<Map<String, Object>> restartStoppedJob(Long stoppedJobExecutionId) {
        try {
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("  DMS Vector Sync Batch Job - RESTART from Checkpoint");
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("Original (stopped) Job Execution ID: {}", stoppedJobExecutionId);

            // Verify the stopped job exists and is in STOPPED state
            org.springframework.batch.core.JobExecution stoppedExecution =
                jobExplorer.getJobExecution(stoppedJobExecutionId);

            if (stoppedExecution == null) {
                logger.warn("❌ Job execution not found: {}", stoppedJobExecutionId);
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(createErrorResponse("EXECUTION_NOT_FOUND",
                        "Job execution not found: " + stoppedJobExecutionId));
            }

            // CRITICAL VALIDATION: Only restart if status is STOPPED
            if (stoppedExecution.getStatus() != org.springframework.batch.core.BatchStatus.STOPPED) {
                logger.warn("❌ Cannot restart - job status is {} (must be STOPPED)",
                    stoppedExecution.getStatus());
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(createErrorResponse("INVALID_STATUS_FOR_RESTART",
                        "Cannot restart job - status is " + stoppedExecution.getStatus() +
                        ". Restart is only allowed for STOPPED jobs."));
            }

            // Use JobOperator to restart from checkpoint
            logger.info("Calling jobOperator.restart({})...", stoppedJobExecutionId);
            Long newExecutionId = jobOperator.restart(stoppedJobExecutionId);

            logger.info("✓ Job restarted successfully from checkpoint!");
            logger.info("New Job Execution ID: {}", newExecutionId);

            // Get new execution details
            org.springframework.batch.core.JobExecution newExecution =
                jobExplorer.getJobExecution(newExecutionId);

            // Record sync restart in DMS_SYNC_STATUS table
            syncStatusManager.recordSyncStart(newExecutionId);

            // Build response
            Map<String, Object> response = new HashMap<>();
            response.put("status", "RESTARTED");
            response.put("message", "Job restarted successfully from checkpoint");
            response.put("originalJobExecutionId", stoppedJobExecutionId);
            response.put("newJobExecutionId", newExecutionId);
            response.put("jobInstanceId", newExecution.getJobInstance().getId());
            response.put("startTime", newExecution.getStartTime() != null ?
                java.sql.Timestamp.valueOf(newExecution.getStartTime()).getTime() : null);
            response.put("jobStatus", newExecution.getStatus().toString());
            response.put("triggeredBy", userInfo.getLoginId());
            response.put("restartMode", true);
            response.put("note", "Job resumed from checkpoint. Already-processed documents will be skipped.");

            logger.info("═══════════════════════════════════════════════════════════════");

            return ResponseEntity.ok(response);

        } catch (org.springframework.batch.core.repository.JobInstanceAlreadyCompleteException e) {
            logger.warn("❌ Cannot restart - job already completed successfully");
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_ALREADY_COMPLETE",
                    "Cannot restart job - it has already completed successfully. " +
                    "Completed jobs cannot be restarted."));

        } catch (org.springframework.batch.core.launch.NoSuchJobExecutionException e) {
            logger.warn("❌ Job execution not found: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createErrorResponse("EXECUTION_NOT_FOUND",
                    "Job execution not found: " + e.getMessage()));

        } catch (org.springframework.batch.core.repository.JobRestartException e) {
            logger.warn("❌ Job restart failed: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_RESTART_FAILED",
                    "Job restart failed: " + e.getMessage()));

        } catch (Exception e) {
            logger.error("❌ Failed to restart job", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("RESTART_FAILED",
                    "Failed to restart job: " + e.getMessage()));
        }
    }

    /**
     * Check if sync can be started (pre-flight check)
     * GET /sm/dela/admin/batch/can-start
     *
     * This endpoint performs a pre-flight check to determine if the sync job
     * can be started. It checks:
     * - dms.sync.enabled property flag
     * - Previous completion status in DMS_SYNC_STATUS table
     * - Current running job status
     *
     * Use this before calling /start to verify if execution is allowed.
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/batch/can-start
     *
     * @return JSON with 'allowed' boolean and reason if blocked
     */
    @RequestMapping(value = "/can-start", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> canStartBatchSync() {
        logger.info("Pre-flight check requested by user: {}", userInfo.getLoginId());

        Map<String, Object> response = new HashMap<>();
        boolean allowed = syncStatusManager.isSyncAllowed();

        response.put("allowed", allowed);
        response.put("timestamp", new java.util.Date());

        /*if (!allowed) {
            response.put("reason", syncStatusManager.getBlockingReason());
            logger.info("Pre-flight check: BLOCKED - {}", syncStatusManager.getBlockingReason());
        } else {
            logger.info("Pre-flight check: ALLOWED - Sync can be started");
        } */

        // Include current sync status if available
        com.tiptech.dela.batch.DMSSyncStatusManager.SyncStatus currentStatus =
            syncStatusManager.getCurrentStatus();

        if (currentStatus != null) {
            Map<String, Object> statusInfo = new HashMap<>();
            statusInfo.put("lastSyncStatus", currentStatus.getSyncStatus());
            statusInfo.put("startTime", currentStatus.getStartTime());
            statusInfo.put("endTime", currentStatus.getEndTime());
            statusInfo.put("documentsProcessed", currentStatus.getTotalDocuments());
            statusInfo.put("successfulDocuments", currentStatus.getSuccessfulDocuments());
            statusInfo.put("failedDocuments", currentStatus.getFailedDocuments());
            statusInfo.put("totalChunks", currentStatus.getTotalChunks());
            response.put("lastSyncInfo", statusInfo);
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Get status of the most recent job execution
     * GET /sm/dela/admin/batch/status
     *
     * Returns detailed status information about the most recent execution
     * of the DMS Vector Sync job, including:
     * - Job execution status (STARTED, COMPLETED, FAILED, etc.)
     * - Start and end times
     * - Duration
     * - Step execution details (read count, write count, etc.)
     *
     * Task 2591407: Fixed to return the truly most recent execution across all instances
     * This ensures that after a restart, the new execution's status is returned,
     * not the old stopped execution's status.
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/batch/status
     *
     * @return Job status details
     */
    @RequestMapping(value = "/status", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getBatchJobStatus() {
        logger.info("Job status requested by user: {}", userInfo.getLoginId());

        try {
            // Find recent job instances (get multiple to cover restart scenarios)
            List<org.springframework.batch.core.JobInstance> jobInstances =
                jobExplorer.findJobInstancesByJobName("dmsVectorSyncJob", 0, 10);

            if (jobInstances.isEmpty()) {
                // Spring Batch metadata is unavailable (in-memory store cleared after server restart).
                // Fall back to DMS_SYNC_STATUS which persists in SQL Server across restarts.
                java.util.Map<String, Object> syncSummary = syncStatusManager.getLastSyncSummary();
                if (syncSummary != null) {
                    String syncStatus = (String) syncSummary.get("SYNC_STATUS");
                    String mappedStatus = mapSyncStatus(syncStatus);
                    logger.info("Spring Batch has no history — falling back to DMS_SYNC_STATUS: {} -> {}", syncStatus, mappedStatus);
                    return ResponseEntity.ok(buildStatusFromSyncSummary(syncSummary, mappedStatus));
                }
                logger.info("No job executions found - job has never been run");
                Map<String, Object> response = new HashMap<>();
                response.put("status", "NEVER_RUN");
                response.put("message", "Job has never been executed");
                return ResponseEntity.ok(response);
            }

            // Find the most recent execution across ALL instances
            // This is important for restart scenarios where multiple executions
            // may exist for the same instance
            org.springframework.batch.core.JobExecution latestExecution = null;

            for (org.springframework.batch.core.JobInstance jobInstance : jobInstances) {
                List<org.springframework.batch.core.JobExecution> executions =
                    jobExplorer.getJobExecutions(jobInstance);

                for (org.springframework.batch.core.JobExecution execution : executions) {
                    if (latestExecution == null ||
                        execution.getId() > latestExecution.getId()) {
                        latestExecution = execution;
                    }
                }
            }

            if (latestExecution == null) {
                return ResponseEntity.ok(createErrorResponse("NO_EXECUTIONS", "No executions found"));
            }

            logger.info("Latest execution ID: {}, Status: {}", latestExecution.getId(), latestExecution.getStatus());

            // Build response with fileCount in steps
            Map<String, Object> response = buildJobExecutionResponse(latestExecution);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Failed to get job status", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("STATUS_RETRIEVAL_FAILED", "Failed to get job status: " + e.getMessage()));
        }
    }

    /**
     * Get details of a specific job execution by ID
     * GET /sm/dela/admin/batch/execution/{executionId}
     *
     * Retrieves detailed information about a specific job execution,
     * including all step executions and their metrics.
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/batch/execution/1
     *
     * @param executionId Job execution ID
     * @return Job execution details
     */
    @RequestMapping(value = "/execution/{executionId}", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getBatchJobExecution(@PathVariable("executionId") Long executionId) {
        logger.info("Job execution {} requested by user: {}", executionId, userInfo.getLoginId());

        try {
            org.springframework.batch.core.JobExecution jobExecution =
                jobExplorer.getJobExecution(executionId);

            if (jobExecution == null) {
                logger.warn("Job execution not found: {}", executionId);
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(createErrorResponse("EXECUTION_NOT_FOUND", "Job execution not found: " + executionId));
            }

            // Build response with fileCount in steps
            Map<String, Object> response = buildJobExecutionResponse(jobExecution);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Failed to get job execution", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("EXECUTION_RETRIEVAL_FAILED", "Failed to get job execution: " + e.getMessage()));
        }
    }

    /**
     * List recent job executions
     * GET /sm/dela/admin/batch/executions?count=10
     *
     * Returns a list of recent job executions with summary information.
     * Useful for viewing execution history and troubleshooting.
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/batch/executions?count=5
     *
     * @param count Number of recent executions to return (default: 10)
     * @return List of job executions
     */
    @RequestMapping(value = "/executions", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getRecentBatchExecutions(
        @RequestParam(name = "count", defaultValue = "10") int count) {

        logger.info("Recent executions (count={}) requested by user: {}", count, userInfo.getLoginId());

        try {
            List<org.springframework.batch.core.JobInstance> jobInstances =
                jobExplorer.findJobInstancesByJobName("dmsVectorSyncJob", 0, count);

            List<Map<String, Object>> executions = new ArrayList<>();

            for (org.springframework.batch.core.JobInstance jobInstance : jobInstances) {
                List<org.springframework.batch.core.JobExecution> jobExecutions =
                    jobExplorer.getJobExecutions(jobInstance);
                for (org.springframework.batch.core.JobExecution execution : jobExecutions) {
                    executions.add(buildJobExecutionSummary(execution));
                }
            }

            Map<String, Object> response = new HashMap<>();
            response.put("totalExecutions", executions.size());
            response.put("executions", executions);

            logger.info("Returning {} executions", executions.size());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Failed to get recent executions", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("EXECUTIONS_RETRIEVAL_FAILED", "Failed to get executions: " + e.getMessage()));
        }
    }

    /**
     * Get all pending skipped documents for UI display
     * GET /sm/dela/admin/batch/skipped-documents
     *
     * Task 2568750: Store skipped document metadata for retry mechanism
     *
     * Returns list of documents that failed during batch processing and are
     * pending retry. Each document includes:
     * - DMSN and Business Unit
     * - File name and document title
     * - Error type and error message
     * - Skip date and job execution ID
     *
     * This endpoint is used by the UI to display failed documents to the user.
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/batch/skipped-documents
     *
     * @return List of pending skipped documents
     */
    @RequestMapping(value = "/skipped-documents", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getSkippedDocuments() {
        logger.info("Skipped documents requested by user: {}", userInfo.getLoginId());

        try {
            List<Map<String, Object>> skippedDocs = skippedDocRepository.getPendingSkippedDocuments();
            int count = skippedDocRepository.getPendingSkippedDocumentCount();

            Map<String, Object> response = new HashMap<>();
            response.put("status", "SUCCESS");
            response.put("totalCount", count);
            response.put("documents", skippedDocs);
            response.put("timestamp", new java.util.Date());

            logger.info("Returning {} pending skipped documents", count);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Failed to get skipped documents", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("SKIPPED_DOCS_RETRIEVAL_FAILED",
                    "Failed to get skipped documents: " + e.getMessage()));
        }
    }

    /**
     * Retry all pending skipped documents
     * POST /sm/dela/admin/batch/retry-skipped
     *
     * Task 2568750: Store skipped document metadata for retry mechanism
     *
     * This endpoint starts a NEW batch job execution that will reprocess
     * all documents that previously failed. The retry process:
     * 1. Gets all pending skipped documents from dela_skipped_documents table
     * 2. Starts batch job in RETRY mode with document list
     * 3. Reader fetches these specific documents from DMS
     * 4. Processor and Writer reprocess them normally
     * 5. Successfully processed documents are marked as SUCCESS
     *
     * The original batch job code is reused - same Reader/Processor/Writer,
     * just with different data source (retry list instead of full scan).
     *
     * Example:
     * curl -X POST http://localhost:8080/TipQAWeb/sm/dela/admin/batch/retry-skipped
     *
     * @return Job execution details for retry job
     */
    @RequestMapping(value = "/retry-skipped", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> retrySkippedDocuments(HttpServletRequest request) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DMS Vector Sync Batch Job - RETRY SKIPPED Request");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("User: {}", userInfo.getLoginId());
        logger.info("Remote Address: {}", request.getRemoteAddr());

        // Defense-in-depth: reject if DELA was not enabled at install time
        ResponseEntity<Map<String, Object>> guard = guardDelaInstalled();
        if (guard != null) {
            logger.info("═══════════════════════════════════════════════════════════════");
            return guard;
        }

        try {
            // Get pending skipped documents
            List<Map<String, Object>> skippedDocs = skippedDocRepository.getPendingSkippedDocuments();

            if (skippedDocs.isEmpty()) {
                logger.info("No pending skipped documents to retry");
                logger.info("═══════════════════════════════════════════════════════════════");
                Map<String, Object> response = new HashMap<>();
                response.put("status", "NO_DOCUMENTS");
                response.put("message", "No pending documents to retry");
                response.put("documentsToRetry", 0);
                return ResponseEntity.ok(response);
            }

            // Build comma-separated DMSN:BU pair list for retry
            // Format: "DMSN1:BU1,DMSN2:BU2,DMSN3:BU3,..."
            // This ensures we retry the exact (DMSN, BUSINESS_UNIT) combinations that failed
            StringBuilder dmsnBuListBuilder = new StringBuilder();
            for (int i = 0; i < skippedDocs.size(); i++) {
                if (i > 0) dmsnBuListBuilder.append(",");
                dmsnBuListBuilder.append(skippedDocs.get(i).get("dmsn"));
                dmsnBuListBuilder.append(":");
                dmsnBuListBuilder.append(skippedDocs.get(i).get("businessUnit"));
            }
            String dmsnBuPairList = dmsnBuListBuilder.toString();

            logger.info("Preparing to retry {} documents", skippedDocs.size());
            logger.info("DMSN:BU pairs to retry: {}", dmsnBuPairList);

            // Create job parameters with RETRY mode
            org.springframework.batch.core.JobParameters jobParameters =
                new org.springframework.batch.core.JobParametersBuilder()
                .addLong("startTime", System.currentTimeMillis())
                .addString("mode", "RETRY")  // Special mode flag
                .addString("retryDmsnList", dmsnBuPairList)  // Pass DMSN:BU pair list
                .addString("triggeredBy", "REST_API_RETRY")
                .addString("triggeredByUser", userInfo.getLoginId())
                .toJobParameters();

            logger.info("Launching DMS Vector Sync Job in RETRY mode...");
            logger.info("Job Parameters: {}", jobParameters);

            // Launch the job asynchronously
            org.springframework.batch.core.JobExecution jobExecution =
                jobLauncher.run(dmsVectorSyncJob, jobParameters);

            logger.info("✓ Retry job launched successfully!");
            logger.info("Job Execution ID: {}", jobExecution.getId());
            logger.info("Job Instance ID: {}", jobExecution.getJobInstance().getId());
            logger.info("Initial Status: {}", jobExecution.getStatus());

            // Build response
            Map<String, Object> response = new HashMap<>();
            response.put("status", "STARTED");
            response.put("message", "Retry job started successfully");
            response.put("jobExecutionId", jobExecution.getId());
            response.put("jobInstanceId", jobExecution.getJobInstance().getId());
            response.put("documentsToRetry", skippedDocs.size());
            response.put("retryMode", true);
            response.put("startTime", jobExecution.getStartTime() != null ?
                java.sql.Timestamp.valueOf(jobExecution.getStartTime()).getTime() : null);
            response.put("jobStatus", jobExecution.getStatus().toString());
            response.put("triggeredBy", userInfo.getLoginId());

            logger.info("═══════════════════════════════════════════════════════════════");

            return ResponseEntity.ok(response);

        } catch (org.springframework.batch.core.repository.JobExecutionAlreadyRunningException e) {
            logger.warn("❌ Retry job is already running");
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse("JOB_ALREADY_RUNNING",
                    "Retry job is already running. Please wait for it to complete."));

        } catch (Exception e) {
            logger.error("❌ Failed to start retry job", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse("RETRY_JOB_START_FAILED",
                    "Failed to start retry job: " + e.getMessage()));
        }
    }

    // ============================================================
    // Helper Methods
    // ============================================================

    /**
     * Build detailed job execution response
     */
    private Map<String, Object> buildJobExecutionResponse(org.springframework.batch.core.JobExecution jobExecution) {
        Map<String, Object> response = new HashMap<>();

        // Job execution info
        response.put("jobExecutionId", jobExecution.getId());
        response.put("jobInstanceId", jobExecution.getJobInstance() != null ?
            jobExecution.getJobInstance().getId() : null);
        response.put("jobName", jobExecution.getJobInstance() != null ?
            jobExecution.getJobInstance().getJobName() : "UNKNOWN");
        response.put("status", jobExecution.getStatus() != null ?
            jobExecution.getStatus().toString() : "UNKNOWN");

        // Convert LocalDateTime to timestamp for JSON serialization
        response.put("startTime", jobExecution.getStartTime() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getStartTime()).getTime() : null);
        response.put("endTime", jobExecution.getEndTime() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getEndTime()).getTime() : null);
        response.put("createTime", jobExecution.getCreateTime() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getCreateTime()).getTime() : null);
        response.put("lastUpdated", jobExecution.getLastUpdated() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getLastUpdated()).getTime() : null);

        response.put("exitStatus", jobExecution.getExitStatus() != null ?
            jobExecution.getExitStatus().getExitCode() : "UNKNOWN");
        response.put("exitMessage", jobExecution.getExitStatus() != null ?
            jobExecution.getExitStatus().getExitDescription() : "");

        // Calculate duration if job has ended
        if (jobExecution.getEndTime() != null && jobExecution.getStartTime() != null) {
            long durationMs = java.time.Duration.between(
                jobExecution.getStartTime(),
                jobExecution.getEndTime()
            ).toMillis();
            response.put("durationMs", durationMs);
            response.put("durationFormatted", formatDuration(durationMs));
        }

        // Step executions
        List<Map<String, Object>> steps = new ArrayList<>();
        for (org.springframework.batch.core.StepExecution stepExecution : jobExecution.getStepExecutions()) {
            Map<String, Object> step = new HashMap<>();
            step.put("stepName", stepExecution.getStepName());
            step.put("status", stepExecution.getStatus().toString());
            step.put("commitCount", stepExecution.getCommitCount());
            step.put("rollbackCount", stepExecution.getRollbackCount());

            // Chunk-step metrics — not applicable for Tasklet steps (e.g. obsoleteCleanupStep)
            if (!"obsoleteCleanupStep".equals(stepExecution.getStepName())) {
                step.put("readCount", stepExecution.getReadCount());
                step.put("writeCount", stepExecution.getWriteCount());
                step.put("skipCount", stepExecution.getSkipCount());

                // Add unique file count from execution context
                // Represents unique (DMSN, Business Unit) pairs processed in current execution
                Integer uniqueFileCount = stepExecution.getExecutionContext().getInt("uniqueFileCount", 0);
                step.put("fileCount", uniqueFileCount);
            }

            steps.add(step);
        }
        response.put("steps", steps);
        // -------------------------------------------------------
        // Live progress fields
        // -------------------------------------------------------

        // Ground-truth count of documents actually present in dela_documents SQLite table.
        // More reliable than checkpointSuccess (which overcounts due to retries and stale state).
        //
        // For full / scheduled / "Run Once" indexing jobs: pass jobExecution.getStartTime()
        // so the count is scoped to this run (starts at 0, grows to scope at completion).
        // Without this, re-indexing the same docs shows a stuck progress bar — INSERT OR
        // REPLACE doesn't change COUNT(*), so the previous run's cumulative count is what
        // gets returned at t=0 of the new run (e.g. "148 of 151" = 98% before any work).
        //
        // For retry jobs (mode=RETRY): pass null to keep the cumulative count.  Retry
        // processes only the small set of PENDING docs; a per-run filter would display
        // a misleading "3 of 151" instead of the user-friendly "148 → 151" progression.
        String jobMode = null;
        try {
            jobMode = jobExecution.getJobParameters().getString("mode");
        } catch (Exception ignore) { /* missing mode → treat as non-retry */ }
        boolean isRetryJob = "RETRY".equals(jobMode);
        long indexedCount = isRetryJob
            ? getIndexedDocumentCount()
            : getIndexedDocumentCount(jobExecution.getStartTime());
        response.put("indexedDocumentCount", indexedCount);

        // Total REL documents available in DM_DOCUMENT (kept for backwards compatibility).
        long totalRelCount = getTotalRelDocumentCount();
        response.put("totalDocumentsInDB", totalRelCount);

        // Scope-filtered total: DM_DOCUMENT rows that match the active indexing filter
        // (all / fromDate / newOnly) read from G_SETUP at poll time.
        // This is the correct progress-bar denominator — stable mid-run, scope-correct
        // for every mode.  The UI uses: successful / (scopeFilteredTotal - failures).
        long scopeFilteredTotal = getScopeFilteredTotal();
        response.put("scopeFilteredTotal", scopeFilteredTotal);

        // Expose indexingOption so Angular can choose the correct denominator logic per mode.
        // For scoped modes (newOnly/fromDate), Angular must NOT fall back to totalInDB when
        // scopeFilteredTotal is 0 (e.g. no docs today) — that would show the wrong denominator.
        try {
            GSetup gsOpt = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            String opt = (gsOpt != null && gsOpt.getIndexingOption() != null)
                ? gsOpt.getIndexingOption() : "all";
            response.put("indexingOption", opt);
        } catch (Exception e) {
            response.put("indexingOption", "all");
        }

        // Ground-truth failed-document count: PENDING rows in dela_skipped_documents.
        // Spring Batch step.skipCount only reflects skips in the CURRENT execution via the
        // official fault-tolerance path.  Documents that failed in a previous run, or were
        // caught internally by the writer, are not tracked there — but they ARE recorded in
        // dela_skipped_documents with retry_status='PENDING'.  This is the authoritative count.
        long pendingSkippedCount = getPendingSkippedCount();
        response.put("pendingSkippedCount", pendingSkippedCount);

        // Failures scoped to THIS job execution only — used by the UI denominator calculation.
        // pendingSkippedCount (above) includes stale PENDING rows from previous runs, which
        // inflates the denominator (e.g. "5 of 8" when 3 failures are from an old run).
        // currentRunFailedCount is scoped to jobExecution.getId() so the denominator reflects
        // only what this run actually attempted.
        long currentRunFailedCount = getPendingSkippedCount(jobExecution.getId());
        response.put("currentRunFailedCount", currentRunFailedCount);

        // Elapsed seconds since the job started (useful while the job is STARTED)
        if (jobExecution.getStartTime() != null) {
            java.time.LocalDateTime endOrNow = jobExecution.getEndTime() != null
                ? jobExecution.getEndTime()
                : java.time.LocalDateTime.now();
            long elapsedSeconds = java.time.Duration.between(
                jobExecution.getStartTime(), endOrNow).getSeconds();
            response.put("elapsedSeconds", elapsedSeconds);
            response.put("elapsedFormatted", formatDuration(elapsedSeconds * 1000));
        }

        // Live checkpoint data: updated every N documents by DMSDocumentWriter
        // (more granular than Spring Batch step-level commit counts)
        try {
            com.tiptech.dela.batch.CheckpointManager.CheckpointData cp =
                checkpointManager.getCheckpoint();
            if (cp != null) {
                response.put("checkpointLastDmsn", cp.getLastProcessedDmsn());
                response.put("checkpointLastBu",   cp.getLastProcessedBusinessUnit());
                response.put("checkpointSuccess",  cp.getSuccessCount());
                response.put("checkpointFailed",   cp.getFailureCount());
                response.put("checkpointChunks",   cp.getTotalChunksCreated());
            }
        } catch (Exception e) {
            logger.debug("Could not read checkpoint data: {}", e.getMessage());
        }

        // Last indexed document: file_name + indexed_date from dela_documents.
        // Used by the UI "Last Indexed Document" field to show "filename : HH:MMam/pm".
        try {
            java.util.Map<String, Object> lastDoc = getLastIndexedDocument();
            response.put("lastIndexedFileName", lastDoc.get("fileName"));
            response.put("lastIndexedAt",
                lastDoc.get("indexedAt") != null
                    ? ((java.sql.Timestamp) lastDoc.get("indexedAt")).getTime()
                    : null);
        } catch (Exception e) {
            logger.debug("Could not read last indexed document: {}", e.getMessage());
        }

        return response;
    }

    /**
     * Build summary job execution response
     */
    private Map<String, Object> buildJobExecutionSummary(org.springframework.batch.core.JobExecution jobExecution) {
        Map<String, Object> summary = new HashMap<>();
        summary.put("jobExecutionId", jobExecution.getId());
        summary.put("status", jobExecution.getStatus().toString());
        summary.put("startTime", jobExecution.getStartTime() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getStartTime()).getTime() : null);
        summary.put("endTime", jobExecution.getEndTime() != null ?
            java.sql.Timestamp.valueOf(jobExecution.getEndTime()).getTime() : null);

        // Get write count from step execution
        long totalWriteCount = 0;
        for (org.springframework.batch.core.StepExecution stepExecution : jobExecution.getStepExecutions()) {
            totalWriteCount += stepExecution.getWriteCount();
        }
        summary.put("documentsProcessed", totalWriteCount);

        return summary;
    }

    /**
     * Map DMS_SYNC_STATUS.SYNC_STATUS values to the Spring Batch BatchStatus names
     * expected by the Angular status component's mapStatusFromResponse().
     */
    private String mapSyncStatus(String syncStatus) {
        if (syncStatus == null) return "NEVER_RUN";
        switch (syncStatus) {
            case "COMPLETED":   return "COMPLETED";
            case "IN_PROGRESS": return "STARTED";
            case "FAILED":      return "FAILED";
            case "STOPPED":     return "STOPPED";
            default:            return "NEVER_RUN";
        }
    }

    /**
     * Build a status response from DMS_SYNC_STATUS data.
     *
     * Called when Spring Batch metadata is unavailable (e.g. after server restart with
     * in-memory JobRepository). DMS_SYNC_STATUS is persisted in SQL Server and always
     * reflects the last known job outcome.
     *
     * Populates the same keys as buildJobExecutionResponse() so the Angular component
     * can display progress, elapsed time, and the last indexed document without change.
     */
    private Map<String, Object> buildStatusFromSyncSummary(java.util.Map<String, Object> syncSummary, String mappedStatus) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", mappedStatus);
        response.put("source", "DMS_SYNC_STATUS"); // diagnostic marker

        // Timestamps
        if (syncSummary.get("START_TIME") instanceof Timestamp) {
            response.put("startTime", ((Timestamp) syncSummary.get("START_TIME")).getTime());
        }
        if (syncSummary.get("END_TIME") instanceof Timestamp) {
            response.put("endTime", ((Timestamp) syncSummary.get("END_TIME")).getTime());
        }

        // Duration
        Object durationSecs = syncSummary.get("DURATION_SECONDS");
        if (durationSecs instanceof Number) {
            long ms = ((Number) durationSecs).longValue() * 1000;
            response.put("durationMs", ms);
            response.put("durationFormatted", formatDuration(ms));
            response.put("elapsedSeconds", ((Number) durationSecs).longValue());
            response.put("elapsedFormatted", formatDuration(ms));
        }

        // Document counts from DMS_SYNC_STATUS
        int totalProcessed = syncSummary.get("TOTAL_DOCUMENTS_PROCESSED") instanceof Number
            ? ((Number) syncSummary.get("TOTAL_DOCUMENTS_PROCESSED")).intValue() : 0;
        int successful = syncSummary.get("SUCCESSFUL_DOCUMENTS") instanceof Number
            ? ((Number) syncSummary.get("SUCCESSFUL_DOCUMENTS")).intValue() : 0;
        int failed = syncSummary.get("FAILED_DOCUMENTS") instanceof Number
            ? ((Number) syncSummary.get("FAILED_DOCUMENTS")).intValue() : 0;

        // Synthetic steps array so the Angular progress logic (steps[0].readCount etc.) works
        Map<String, Object> step = new HashMap<>();
        step.put("stepName", "dmsVectorSyncStep");
        step.put("status", mappedStatus);
        step.put("readCount",  totalProcessed);
        step.put("writeCount", successful);
        step.put("skipCount",  failed);
        step.put("fileCount",  successful);
        response.put("steps", java.util.Collections.singletonList(step));

        // Live ground-truth counts from SQLite / SQL Server (same helpers as buildJobExecutionResponse).
        //
        // Pass the persisted START_TIME so the indexed count is scoped to the last run
        // recorded in DMS_SYNC_STATUS — otherwise re-indexing after a server restart would
        // show the cumulative count from earlier runs and stick the progress bar near 100%.
        // DMS_SYNC_STATUS doesn't track retry vs full-index, so per-run scoping is the
        // safe default here (the user is on the Status tab inspecting the last run).
        java.time.LocalDateTime syncStartLdt = null;
        if (syncSummary.get("START_TIME") instanceof Timestamp) {
            syncStartLdt = ((Timestamp) syncSummary.get("START_TIME")).toLocalDateTime();
        }
        response.put("indexedDocumentCount", getIndexedDocumentCount(syncStartLdt));
        response.put("totalDocumentsInDB",   getTotalRelDocumentCount());
        response.put("scopeFilteredTotal",   getScopeFilteredTotal());
        response.put("pendingSkippedCount",  getPendingSkippedCount());
        try {
            GSetup gsOpt = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            String opt = (gsOpt != null && gsOpt.getIndexingOption() != null)
                ? gsOpt.getIndexingOption() : "all";
            response.put("indexingOption", opt);
        } catch (Exception e) {
            response.put("indexingOption", "all");
        }

        // Last-processed checkpoint from DMS_SYNC_STATUS
        Object lastDmsn = syncSummary.get("LAST_PROCESSED_DMSN");
        Object lastBU   = syncSummary.get("LAST_PROCESSED_BUSINESS_UNIT");
        if (lastDmsn instanceof Number) {
            response.put("checkpointLastDmsn", ((Number) lastDmsn).longValue());
        }
        if (lastBU != null) {
            response.put("checkpointLastBu", lastBU.toString());
        }

        // Last indexed document (ground truth from SQLite)
        try {
            java.util.Map<String, Object> lastDoc = getLastIndexedDocument();
            response.put("lastIndexedFileName", lastDoc.get("fileName"));
            response.put("lastIndexedAt",
                lastDoc.get("indexedAt") != null
                    ? ((Timestamp) lastDoc.get("indexedAt")).getTime()
                    : null);
        } catch (Exception e) {
            logger.debug("Could not read last indexed document in DMS_SYNC_STATUS fallback: {}", e.getMessage());
        }

        return response;
    }

    /**
     * Create error response map
     */
    private Map<String, Object> createErrorResponse(String errorCode, String message) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "ERROR");
        response.put("errorCode", errorCode);
        response.put("message", message);
        response.put("timestamp", new java.util.Date());
        return response;
    }

    /**
     * Defense-in-depth guard for batch / scheduler endpoints.
     *
     * Returns a 503 response when DELA was not enabled at install time
     * ({@code dela.enabled=false} in dela.properties). This closes the back-door
     * where a user could URL-direct-navigate to the Setup tab and invoke
     * /start, /scheduler/enable, or /scheduler/disable even though the installer
     * was run with No.
     *
     * @return {@code null} when DELA is installed (request may proceed); a 503
     *         ResponseEntity otherwise (caller must return it).
     */
    private ResponseEntity<Map<String, Object>> guardDelaInstalled() {
        if (delaEnabledFromProperties) {
            return null;
        }
        logger.warn("Rejecting DELA batch/scheduler request — dela.enabled=false in dela.properties. " +
                "Re-run the TIPQA installer and select Yes to enable DELA.");
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(createErrorResponse("DELA_NOT_INSTALLED",
                        "DELA is not installed on this TIPQA server. Re-run the TIPQA installer and select Yes at the DELA prompt to enable."));
    }

    /**
     * Format duration in human-readable format
     */
    private String formatDuration(long durationMs) {
        long hours = durationMs / 3600000;
        long minutes = (durationMs % 3600000) / 60000;
        long seconds = (durationMs % 60000) / 1000;

        if (hours > 0) {
            return String.format("%d hours %d minutes %d seconds", hours, minutes, seconds);
        } else if (minutes > 0) {
            return String.format("%d minutes %d seconds", minutes, seconds);
        } else {
            return String.format("%d seconds", seconds);
        }
    }

    /**
     * Get DELA enabled status from G_SETUP table
     * GET /sm/dela/admin/config/enabled
     *
     * This endpoint returns the DELA_ENABLED flag from the G_SETUP table.
     * Used by the frontend to determine if the DELA icon should be active or greyed out.
     *
     * Response:
     * - enabled: true if DELA_ENABLED = 1, false if DELA_ENABLED = 0 or null
     *
     * Example:
     * curl http://localhost:8080/TipQAWeb/sm/dela/admin/config/enabled
     *
     * @return JSON with enabled boolean flag
     */
    @RequestMapping(value = "/config/enabled", method = RequestMethod.GET, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> getDelaEnabledStatus() {
        logger.info("DELA enabled status requested by user: {}", userInfo.getLoginId());

        try {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            Map<String, Object> response = new HashMap<>();

            // "installed" reflects the install-time choice captured in dela.properties → dela.enabled.
            // Tied to the WAR's bundled config; cannot change without re-running the installer.
            // Drives Dela TAB visibility in Global Product Parameters.
            response.put("installed", delaEnabledFromProperties);

            // "enabled" reflects the runtime G_SETUP.DELA_ENABLED column (admin-toggleable via Enable/Disable).
            // Drives Dela chat ICON visibility in the header.
            if (gSetup != null && gSetup.getDelaEnabled() != null) {
                boolean enabled = gSetup.getDelaEnabled() == 1;
                response.put("enabled", enabled);
                logger.info("DELA status: installed={} enabled={}", delaEnabledFromProperties, enabled);
            } else {
                response.put("enabled", true);
                logger.info("DELA status: installed={} enabled=true (column null — default)", delaEnabledFromProperties);
            }

            response.put("timestamp", new java.util.Date());
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Failed to get DELA enabled status", e);
            // On error, default to enabled (fail-safe: don't break existing functionality)
            // installed is reported from the @Value field, which always has a definite value
            Map<String, Object> response = new HashMap<>();
            response.put("installed", delaEnabledFromProperties);
            response.put("enabled", true);
            response.put("error", "Failed to read configuration: " + e.getMessage());
            response.put("timestamp", new java.util.Date());
            return ResponseEntity.ok(response);
        }
    }

    /**
     * Enable DELA auto-scheduling
     * POST /sm/dela/admin/scheduler/enable
     *
     * This endpoint enables DELA auto-scheduling by setting DELA_ENABLED = 1
     * in the G_SETUP table. Once enabled, the DMS Vector Sync batch job will
     * run automatically every 12 hours.
     *
     * Effects:
     * - Sets DELA_ENABLED = 1 in G_SETUP table
     * - Auto-scheduler will execute batch job every 12 hours (12:00 AM, 12:00 PM)
     * - DELA icon remains active in the UI
     * - Run Once button remains available for ad-hoc execution
     *
     * Example:
     * curl -X POST http://localhost:8080/TipQAWeb/sm/dela/admin/scheduler/enable
     *
     * @return Success or error response
     */
    @org.springframework.transaction.annotation.Transactional
    @RequestMapping(value = "/scheduler/enable", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> enableScheduler(HttpServletRequest request) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DELA Auto-Scheduler - ENABLE Request");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("User: {}", userInfo.getLoginId());
        logger.info("Remote Address: {}", request.getRemoteAddr());

        // Defense-in-depth: reject if DELA was not enabled at install time
        ResponseEntity<Map<String, Object>> guard = guardDelaInstalled();
        if (guard != null) {
            logger.info("═══════════════════════════════════════════════════════════════");
            return guard;
        }

        try {
            // Get GSetup record
            //com.tiptech.tipqadatamodel.domain.GSetup gSetup = gSetupDAO.getGSetup("Global Product Parameters");
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            if (gSetup == null) {
                logger.error("❌ G_SETUP record not found");
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("GSETUP_NOT_FOUND",
                                "Global Product Parameters configuration not found"));
            }

            // Set DELA_ENABLED = 1 (enabled)
            gSetup.setDelaEnabled(1);

            // Save to database
            org.hibernate.Session session = sessionFactory.getCurrentSession();
            gSetupDAO.saveGSetup(session, gSetup);

            logger.info("✓ DELA auto-scheduling ENABLED successfully");
            logger.info("Batch job will now run automatically every 12 hours");
            logger.info("Next scheduled execution: 12:00 AM or 12:00 PM");

            Map<String, Object> response = new HashMap<>();
            response.put("status", "SUCCESS");
            response.put("message", "DELA auto-scheduling enabled successfully");
            response.put("delaEnabled", true);
            response.put("schedulerActive", true);
            response.put("scheduleInterval", "Every 12 hours (12:00 AM, 12:00 PM)");
            response.put("enabledBy", userInfo.getLoginId());
            response.put("timestamp", new java.util.Date());

            logger.info("═══════════════════════════════════════════════════════════════");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("❌ Failed to enable DELA auto-scheduling", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("ENABLE_FAILED",
                            "Failed to enable auto-scheduling: " + e.getMessage()));
        }
    }

    /**
     * Disable DELA auto-scheduling
     * POST /sm/dela/admin/scheduler/disable
     *
     * This endpoint disables DELA auto-scheduling by setting DELA_ENABLED = 0
     * in the G_SETUP table. Once disabled, the DMS Vector Sync batch job will
     * NOT run automatically.
     *
     * Effects:
     * - Sets DELA_ENABLED = 0 in G_SETUP table
     * - Auto-scheduler will skip execution (batch job does NOT run)
     * - DELA icon becomes greyed out in the UI
     * - Run Once button becomes disabled
     *
     * Note: This does NOT stop a currently running batch job.
     * Use POST /sm/dela/admin/batch/stop to stop a running job.
     *
     * Example:
     * curl -X POST http://localhost:8080/TipQAWeb/sm/dela/admin/scheduler/disable
     *
     * @return Success or error response
     */
    @org.springframework.transaction.annotation.Transactional
    @RequestMapping(value = "/scheduler/disable", method = RequestMethod.POST, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Object>> disableScheduler(HttpServletRequest request) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DELA Auto-Scheduler - DISABLE Request");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("User: {}", userInfo.getLoginId());
        logger.info("Remote Address: {}", request.getRemoteAddr());

        // Defense-in-depth: reject if DELA was not enabled at install time
        ResponseEntity<Map<String, Object>> guard = guardDelaInstalled();
        if (guard != null) {
            logger.info("═══════════════════════════════════════════════════════════════");
            return guard;
        }

        try {
            // Get GSetup record
            //com.tiptech.tipqadatamodel.domain.GSetup gSetup = gSetupDAO.getGSetup("Global Product Parameters");
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            if (gSetup == null) {
                logger.error("❌ G_SETUP record not found");
                logger.info("═══════════════════════════════════════════════════════════════");
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(createErrorResponse("GSETUP_NOT_FOUND",
                                "Global Product Parameters configuration not found"));
            }

            // Set DELA_ENABLED = 0 (disabled)
            gSetup.setDelaEnabled(0);

            // Save to database
            org.hibernate.Session session = sessionFactory.getCurrentSession();
            gSetupDAO.saveGSetup(session, gSetup);

            logger.info("✓ DELA auto-scheduling DISABLED successfully");
            logger.info("Batch job will NO LONGER run automatically");

            // Stop any currently running batch job
            boolean batchJobStopped = false;
            Long runningJobExecutionId = findRunningJobExecution();
            if (runningJobExecutionId != null) {
                logger.info("Running batch job detected (execution ID: {}) - sending stop request", runningJobExecutionId);
                try {
                    jobOperator.stop(runningJobExecutionId);
                    batchJobStopped = true;
                    logger.info("✓ Stop request sent to batch job execution: {}", runningJobExecutionId);
                } catch (org.springframework.batch.core.launch.NoSuchJobExecutionException | org.springframework.batch.core.launch.JobExecutionNotRunningException e) {
                    logger.warn("Batch job was not running when stop was attempted: {}", e.getMessage());
                }
            } else {
                logger.info("No running batch job found - nothing to stop");
            }

            Map<String, Object> response = new HashMap<>();
            response.put("status", "SUCCESS");
            response.put("message", "DELA auto-scheduling disabled successfully");
            response.put("delaEnabled", false);
            response.put("schedulerActive", false);
            response.put("batchJobStopped", batchJobStopped);
            response.put("note", "Auto-scheduler will not execute batch job. DELA icon will be greyed out.");
            response.put("disabledBy", userInfo.getLoginId());
            response.put("timestamp", new java.util.Date());

            logger.info("═══════════════════════════════════════════════════════════════");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("❌ Failed to disable DELA auto-scheduling", e);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("DISABLE_FAILED",
                            "Failed to disable auto-scheduling: " + e.getMessage()));
        }
    }
}
