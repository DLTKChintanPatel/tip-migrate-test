package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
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
    private org.springframework.batch.core.launch.JobLauncher jobLauncher;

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

    /**
     * Start or restart the DMS Vector Sync batch job
     * POST /sm/dela/admin/batch/start?restart=true
     *
     * This endpoint starts the one-time sync job that exports all TIP DMS documents
     * into the SQLite vector database. The job includes:
     * - Reading documents from DM_DOCUMENT table
     * - Extracting text content from files
     * - Chunking large documents
     * - Generating embeddings via DGPT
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
        if (!syncStatusManager.isSyncAllowed()) {
            String blockingReason = syncStatusManager.getBlockingReason();
            logger.warn("❌ Sync execution blocked: {}", blockingReason);
            logger.info("═══════════════════════════════════════════════════════════════");
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(createErrorResponse("SYNC_BLOCKED", blockingReason));
        }

        // Task 2591407: Smart checkpoint reset for fresh job start
        // If this is NOT a restart and last job status is COMPLETED/FAILED/NOT_STARTED, reset checkpoint
        if (!restart) {
            String lastStatus = syncStatusManager.getLastSyncStatus();

            if (lastStatus == null ||
                "COMPLETED".equals(lastStatus) ||
                "FAILED".equals(lastStatus) ||
                "NOT_STARTED".equals(lastStatus)) {

                logger.info("Fresh job start detected (last status: {}) - resetting checkpoint",
                    lastStatus != null ? lastStatus : "none");
                checkpointManager.resetCheckpoint();
            } else {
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
               // .addString("triggeredByUser", userInfo.getLoginId())
                        // .addString("triggeredByUser", userInfo.getLoginId())
                        // TODO:  Hardcoded for now, later getting user info details from the UI value
                        .addString("triggeredByUser", "admin")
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

        if (!allowed) {
            response.put("reason", syncStatusManager.getBlockingReason());
            logger.info("Pre-flight check: BLOCKED - {}", syncStatusManager.getBlockingReason());
        } else {
            logger.info("Pre-flight check: ALLOWED - Sync can be started");
        }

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
                //.addString("triggeredByUser", userInfo.getLoginId())
                        // TODO:  Hardcoded for now, later getting user info details from the UI value
                        .addString("triggeredByUser", "admin")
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
}
