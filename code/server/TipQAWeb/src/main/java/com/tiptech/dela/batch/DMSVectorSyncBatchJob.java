package com.tiptech.dela.batch;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.*;
import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.PlatformTransactionManager;

/**
 * DMS Vector Sync Batch Job Configuration
 *
 * Task 2536144: One-time sync: Export TIP DMS documents into SQLite vector DB
 *
 * This Spring Batch job exports all TIP Document Management System documents
 * (content + metadata) into the SQLite vector database used by the Python bridge.
 *
 * Features:
 * - Resumable via sync_checkpoint.json
 * - Error logging to sync_errors.log
 * - Chunks large documents (1024 chars, 256 overlap)
 * - Generates embeddings via DGPT
 * - Inserts into vector DB via Python bridge
 * - Minimal disruption (batch processing with fault tolerance)
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@Configuration
@EnableBatchProcessing
public class DMSVectorSyncBatchJob {

    private static final Logger logger = LogManager.getLogger(DMSVectorSyncBatchJob.class);

    @Autowired
    private DMSDocumentReader documentReader;

    @Autowired
    private DMSDocumentProcessor documentProcessor;

    @Autowired
    private DMSDocumentWriter documentWriter;

    @Autowired
    private CheckpointManager checkpointManager;

    @Autowired
    private DMSSyncStatusManager syncStatusManager;

    @Value("${dms.sync.batch.chunk.size:10}")
    private int chunkSize;

    @Value("${dms.sync.skip.limit:2147483647}")
    private int skipLimit;

    /**
     * Main job bean
     */
    @Bean(name = "dmsVectorSyncJob")
    public Job dmsVectorSyncJob(JobRepository jobRepository, Step dmsVectorSyncStep) {
        logger.info("Configuring DMS Vector Sync Batch Job");

        return new JobBuilder("dmsVectorSyncJob", jobRepository)
            .incrementer(new RunIdIncrementer())
            .start(dmsVectorSyncStep)
            .listener(new DMSVectorSyncJobListener(checkpointManager, syncStatusManager))
            .build();
    }

    /**
     * Main processing step
     * Reads DMS documents, processes them, writes to vector DB
     */
    @Bean
    public Step dmsVectorSyncStep(JobRepository jobRepository,
                                   PlatformTransactionManager transactionManager) {
        return new StepBuilder("dmsVectorSyncStep", jobRepository)
            .<DmsDocument, ProcessedDocument>chunk(chunkSize, transactionManager)
            .reader(documentReader)
            .processor(documentProcessor)
            .writer(documentWriter)
            .faultTolerant()
            .skipLimit(skipLimit)  // Configurable skip limit (default: unlimited)
            .skip(Throwable.class)  // Skip any throwable (exceptions and errors like NoClassDefFoundError)
            .noSkip(OutOfMemoryError.class)  // Don't skip critical JVM errors
            .noSkip(StackOverflowError.class)  // Don't skip stack overflow errors
            .noRetry(Throwable.class)  // Disable retry for all throwables - only skip failed documents
            .listener(new DMSVectorSyncStepListener())
            .build();
    }

    /**
     * Job execution listener
     */
    public static class DMSVectorSyncJobListener implements JobExecutionListener {

        private static final Logger logger = LogManager.getLogger(DMSVectorSyncJobListener.class);

        private final CheckpointManager checkpointManager;
        private final DMSSyncStatusManager syncStatusManager;

        public DMSVectorSyncJobListener(CheckpointManager checkpointManager,
                                        DMSSyncStatusManager syncStatusManager) {
            this.checkpointManager = checkpointManager;
            this.syncStatusManager = syncStatusManager;
        }

        @Override
        public void beforeJob(JobExecution jobExecution) {
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("  TIP DMS VECTOR SYNC BATCH JOB");
            logger.info("  Task 2536144: One-time sync of DMS documents to Vector DB");
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("Job ID: {}", jobExecution.getJobId());
            logger.info("Start Time: {}", jobExecution.getStartTime());

            // Task 2570169: Record sync start in DMS_SYNC_STATUS table
            // This ensures a row exists for the afterJob() UPDATE to succeed
            syncStatusManager.recordSyncStart(jobExecution.getId());
        }

        @Override
        public void afterJob(JobExecution jobExecution) {
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("  DMS VECTOR SYNC JOB - FINAL SUMMARY");
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("Status: {}", jobExecution.getStatus());
            logger.info("Start Time: {}", jobExecution.getStartTime());
            logger.info("End Time: {}", jobExecution.getEndTime());

            if (jobExecution.getEndTime() != null && jobExecution.getStartTime() != null) {
                long durationSeconds = java.time.Duration.between(
                    jobExecution.getStartTime(),
                    jobExecution.getEndTime()
                ).getSeconds();
                logger.info("Duration: {} hours {} minutes",
                    durationSeconds / 3600, (durationSeconds % 3600) / 60);
            }

            // Record completion status in database
            try {
                CheckpointManager.CheckpointData checkpoint = checkpointManager.getCheckpoint();

                if (jobExecution.getStatus() == org.springframework.batch.core.BatchStatus.COMPLETED) {
                    // Mark checkpoint as complete
                    checkpointManager.markComplete();

                    // Record in database
                    syncStatusManager.recordSyncCompletion(
                        jobExecution.getId(),
                        "COMPLETED",
                        (int) checkpoint.processedCount,
                        (int) checkpoint.successCount,
                        (int) checkpoint.failureCount,
                        (int) checkpoint.totalChunksCreated,
                        checkpoint.lastProcessedDmsn,
                        checkpoint.lastProcessedBusinessUnit
                    );

                    logger.info("✓ Sync completion recorded in database");
                } else {
                    // Record failure
                    String errorMessage = jobExecution.getExitStatus().getExitDescription();
                    syncStatusManager.recordSyncFailure(jobExecution.getId(), errorMessage);

                    logger.warn("✓ Sync failure recorded in database: {}", errorMessage);
                }
            } catch (Exception e) {
                logger.error("Failed to record sync completion in database: {}", e.getMessage());
            }

            logger.info("═══════════════════════════════════════════════════════════════");
        }
    }

    /**
     * Step execution listener
     */
    public static class DMSVectorSyncStepListener implements StepExecutionListener {

        private static final Logger logger = LogManager.getLogger(DMSVectorSyncStepListener.class);

        @Override
        public void beforeStep(StepExecution stepExecution) {
            logger.info("────────────────────────────────────────────────────────────────");
            logger.info("DEBUG: STEP LISTENER - beforeStep() CALLED");
            logger.info("DEBUG: Step name: {}", stepExecution.getStepName());
            logger.info("DEBUG: Job Execution ID: {}", stepExecution.getJobExecutionId());
            logger.info("STEP: {} [STARTED]", stepExecution.getStepName());
            logger.info("────────────────────────────────────────────────────────────────");
        }

        @Override
        public ExitStatus afterStep(StepExecution stepExecution) {
            logger.info("────────────────────────────────────────────────────────────────");
            logger.info("STEP: {} [COMPLETED]", stepExecution.getStepName());
            logger.info("Read Count: {}", stepExecution.getReadCount());
            logger.info("Write Count: {}", stepExecution.getWriteCount());
            logger.info("Skip Count: {}", stepExecution.getSkipCount());
            logger.info("────────────────────────────────────────────────────────────────");
            return stepExecution.getExitStatus();
        }
    }
}
