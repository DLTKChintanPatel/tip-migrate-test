package com.tiptech.dela.service;

import com.tiptech.dela.batch.CheckpointManager;
import com.tiptech.dela.batch.DMSSyncStatusManager;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

/**
 * DelaAutoSchedulerService
 *
 * Automatically executes the DMS Vector Sync batch job every 12 hours
 * if DELA is enabled in the Global Product Parameters.
 *
 * Schedule: Runs every 12 hours at minute 0 (12:00 AM and 12:00 PM)
 * Cron expression: second=0 minute=0 hour=every-12-hours day=any month=any weekday=any
 *
 * Task 2577997: DELA Icon Enable/Disable Integration - Priority 2
 *
 * Enable/Disable Logic:
 * - DELA_ENABLED = 1 (enabled): Batch job runs every 12 hours automatically
 * - DELA_ENABLED = 0 (disabled): Batch job does NOT run (skipped)
 * - DELA_ENABLED = null: Default to enabled (backwards compatible)
 *
 * @author Ramesh Kumar S
 * @version 1.0.0
 */
@Service(value = "DelaAutoSchedulerService")
public class DelaAutoSchedulerService {

    private static final Logger logger = LogManager.getLogger(DelaAutoSchedulerService.class);

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private JobLauncher jobLauncher;

    @Autowired
    @Qualifier("dmsVectorSyncJob")
    private Job dmsVectorSyncJob;

    @Autowired
    private CheckpointManager checkpointManager;

    @Autowired
    private DMSSyncStatusManager syncStatusManager;

    /**
     * Scheduled task that runs every 12 hours
     * Checks DELA_ENABLED flag and starts batch job if enabled
     *
     * Cron Expression: 0 0 (every 12 hours) (any day) (any month) (any weekday)
     * - Second: 0
     * - Minute: 0
     * - Hour: Every 12 hours (0 and 12)
     * - Day of Month: any
     * - Month: any
     * - Day of Week: any
     *
     * Execution times: 12:00 AM and 12:00 PM daily
     */
    @Scheduled(cron = "0 0 */12 * * *")
    public void executeAutoScheduledBatch() {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  DELA Auto-Scheduler - 12-Hour Batch Job Trigger");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("Scheduler triggered at: {}", new java.util.Date());

        try {
            // Check DELA_ENABLED flag from G_SETUP table
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            if (gSetup == null) {
                logger.warn("❌ G_SETUP record not found - skipping auto-scheduled batch execution");
                logger.info("═══════════════════════════════════════════════════════════════");
                return;
            }

            Integer delaEnabled = gSetup.getDelaEnabled();

            // If DELA_ENABLED is null, default to enabled (backwards compatible)
            if (delaEnabled != null && delaEnabled == 0) {
                logger.info("Dela is disabled - skipping auto-scheduled batch execution");
                return;
            }

            logger.info("✓ DELA is ENABLED - starting auto-scheduled batch job...");

            // Reset checkpoint if no job is currently in progress.
            // Without this, a stale checkpoint from a previous run would cause
            // readNormalDocuments() to query "DMSN > lastProcessedDmsn" and return 0 docs.
            String lastStatus = syncStatusManager.getLastSyncStatus();
            if (lastStatus == null ||
                "COMPLETED".equals(lastStatus) ||
                "FAILED".equals(lastStatus) ||
                "NOT_STARTED".equals(lastStatus)) {
                logger.info("Auto-scheduler: resetting checkpoint for fresh start (last status: {})",
                    lastStatus != null ? lastStatus : "none");
                checkpointManager.resetCheckpoint();
            } else {
                logger.info("Auto-scheduler: preserving checkpoint (last status: {})", lastStatus);
            }

            // Create job parameters with timestamp and trigger type
            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("startTime", System.currentTimeMillis())
                    .addString("triggeredBy", "AUTO_SCHEDULER")
                    .addString("triggeredByUser", "system")
                    .addString("schedulerType", "12_HOUR_AUTO")
                    .toJobParameters();

            logger.info("Launching DMS Vector Sync Job (auto-scheduled)...");
            logger.info("Job Parameters: {}", jobParameters);

            // Launch the job asynchronously
            org.springframework.batch.core.JobExecution jobExecution =
                    jobLauncher.run(dmsVectorSyncJob, jobParameters);

            logger.info("✓ Auto-scheduled batch job launched successfully!");
            logger.info("Job Execution ID: {}", jobExecution.getId());
            logger.info("Job Instance ID: {}", jobExecution.getJobInstance().getId());
            logger.info("Initial Status: {}", jobExecution.getStatus());
            logger.info("═══════════════════════════════════════════════════════════════");

        } catch (org.springframework.batch.core.repository.JobExecutionAlreadyRunningException e) {
            logger.warn("❌ Batch job is already running - skipping this auto-scheduled execution");
            logger.info("Next scheduled execution will be in 12 hours");
            logger.info("═══════════════════════════════════════════════════════════════");

        } catch (org.springframework.batch.core.repository.JobRestartException e) {
            logger.error("❌ Job restart failed during auto-scheduled execution: {}", e.getMessage());
            logger.info("═══════════════════════════════════════════════════════════════");

        } catch (org.springframework.batch.core.repository.JobInstanceAlreadyCompleteException e) {
            logger.warn("❌ Job instance already complete - cannot restart from auto-scheduler");
            logger.info("═══════════════════════════════════════════════════════════════");

        } catch (Exception e) {
            logger.error("❌ Failed to execute auto-scheduled batch job", e);
            logger.error("Error: {}", e.getMessage());
            logger.info("Next scheduled execution will be in 12 hours");
            logger.info("═══════════════════════════════════════════════════════════════");
        }
    }

    /**
     * Get next scheduled execution time
     * Helper method for logging/debugging
     *
     * @return String representation of next execution time
     */
    public String getNextExecutionTime() {
        java.util.Calendar calendar = java.util.Calendar.getInstance();
        int currentHour = calendar.get(java.util.Calendar.HOUR_OF_DAY);

        // Calculate next execution hour (0 or 12)
        int nextHour = currentHour < 12 ? 12 : 0;

        // If next hour is 0 (midnight), it's the next day
        if (nextHour == 0) {
            calendar.add(java.util.Calendar.DAY_OF_MONTH, 1);
        }

        calendar.set(java.util.Calendar.HOUR_OF_DAY, nextHour);
        calendar.set(java.util.Calendar.MINUTE, 0);
        calendar.set(java.util.Calendar.SECOND, 0);

        return calendar.getTime().toString();
    }
}
