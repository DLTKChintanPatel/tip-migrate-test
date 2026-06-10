package com.tiptech.dela.batch;

import com.tiptech.dela.config.BYOKConfigurationService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.*;
import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.task.TaskExecutor;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.transaction.PlatformTransactionManager;

import java.util.concurrent.ThreadPoolExecutor;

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

    @Autowired
    private DMSDocumentSkipListener skipListener;

    @Autowired
    private DMSDocumentWriteListener writeListener;

    @Autowired
    private DMSDocumentRetryListener retryListener;

    @Autowired
    private ObsoleteCleanupTasklet obsoleteCleanupTasklet;

    @Autowired
    private BYOKConfigurationService byokConfigurationService;

    @Autowired
    private com.tiptech.dela.repository.DelaSQLiteRepository delaSQLiteRepository;

    @Autowired
    private com.tiptech.dela.service.DelaShardManager delaShardManager;

    @Value("${dms.sync.batch.chunk.size:10}")
    private int chunkSize;

    @Value("${dms.sync.skip.limit:2147483647}")
    private int skipLimit;

    @Value("${dms.sync.thread.pool.size:4}")
    private int threadPoolSize;

    @Value("${dms.sync.thread.queue.capacity:80}")
    private int queueCapacity;

    @Value("${dms.sync.throttle.limit:4}")
    private int throttleLimit;

    @Value("${dms.sync.write.retry.limit:3}")
    private int writeRetryLimit;

    @Value("${dms.sync.write.retry.backoff.delay:2000}")
    private long writeRetryBackoffDelay;

    /**
     * TaskExecutor for multi-threaded document processing
     *
     * Performance Impact:
     * - 1 thread: 88 minutes (baseline with existing optimizations)
     * - 4 threads: 22 minutes (4x speedup)
     *
     * Thread Safety:
     * - Reader: Auto-wrapped in SynchronizedItemStreamReader by Spring Batch
     * - Processor: Already thread-safe (no shared state)
     * - Writer: NOT synchronized by Spring Batch — multiple threads call write() simultaneously
     *           (throttleLimit=4); .hnsw writes are serialized via rowidLock in DelaSQLiteRepository
     *
     * Configuration via dela.properties:
     * - dms.sync.thread.pool.size (default: 4)
     * - dms.sync.thread.queue.capacity (default: 80)
     * - dms.sync.throttle.limit (default: 4)
     */
    @Bean(name = "dmsVectorSyncTaskExecutor")
    public TaskExecutor dmsVectorSyncTaskExecutor() {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  Configuring DMS Vector Sync TaskExecutor");
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("Thread Pool Size: {}", threadPoolSize);
        logger.info("Queue Capacity: {}", queueCapacity);
        logger.info("Throttle Limit: {}", throttleLimit);
        logger.info("Expected Performance:");
        logger.info("  - Single-threaded: 88 minutes");
        logger.info("  - Multi-threaded ({} threads): ~{} minutes",
            threadPoolSize, 88 / Math.max(threadPoolSize, 1));
        logger.info("═══════════════════════════════════════════════════════════════");

        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();

        // Core pool: Number of threads always active
        executor.setCorePoolSize(threadPoolSize);

        // Max pool: Allow burst capacity (2x core size)
        executor.setMaxPoolSize(threadPoolSize * 2);

        // Queue: Pending tasks before rejection
        executor.setQueueCapacity(queueCapacity);

        // Thread naming for debugging
        executor.setThreadNamePrefix("DMSVectorSync-");

        // Graceful shutdown
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(300); // 5 minutes max wait

        // Rejection policy: Caller runs (provides back-pressure)
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());

        executor.initialize();

        logger.info("✓ TaskExecutor initialized successfully");
        return executor;
    }

    /**
     * Purge step: removes OBSOLETE documents from dela before the sync step runs.
     * Runs as a single-threaded Tasklet — no Reader/Processor/Writer needed.
     */
    @Bean
    public Step obsoleteCleanupStep(JobRepository jobRepository,
                                    @Qualifier("transactionManager") PlatformTransactionManager transactionManager) {
        return new StepBuilder("obsoleteCleanupStep", jobRepository)
            .tasklet(obsoleteCleanupTasklet, transactionManager)
            .build();
    }

    /**
     * Main job bean.
     * obsoleteCleanupStep runs first; dmsVectorSyncStep follows.
     */
    @Bean(name = "dmsVectorSyncJob")
    public Job dmsVectorSyncJob(JobRepository jobRepository,
                                @Qualifier("obsoleteCleanupStep") Step obsoleteCleanupStep,
                                @Qualifier("dmsVectorSyncStep") Step dmsVectorSyncStep) {
        logger.info("Configuring DMS Vector Sync Batch Job");

        return new JobBuilder("dmsVectorSyncJob", jobRepository)
            .incrementer(new RunIdIncrementer())
            .start(obsoleteCleanupStep)   // ← purge obsolete docs first
            .next(dmsVectorSyncStep)      // ← then run the normal sync
            .listener(new DMSVectorSyncJobListener(checkpointManager, syncStatusManager, byokConfigurationService, delaSQLiteRepository, delaShardManager))
            .build();
    }

    /**
     * Main processing step
     * Reads DMS documents, processes them, writes to vector DB
     *
     * MULTI-THREADING ENABLED:
     * - TaskExecutor processes chunks in parallel
     * - Reader is auto-wrapped in SynchronizedItemStreamReader
     * - Writer is called synchronously (one thread at a time)
     * - Throttle limit prevents thread pool saturation
     */
    @Bean
    public Step dmsVectorSyncStep(JobRepository jobRepository,
                                   @Qualifier("transactionManager") PlatformTransactionManager transactionManager,
                                   @Qualifier("dmsVectorSyncTaskExecutor") TaskExecutor dmsVectorSyncTaskExecutor) {
        return new StepBuilder("dmsVectorSyncStep", jobRepository)
            .<DmsDocument, ProcessedDocument>chunk(chunkSize, transactionManager)
            .reader(documentReader)
            .processor(documentProcessor)
            .writer(documentWriter)
            // *** MULTI-THREADING CONFIGURATION ***
            .taskExecutor(dmsVectorSyncTaskExecutor)  // Enable parallel processing
            .throttleLimit(throttleLimit)              // Limit concurrent chunks
            // *** FAULT TOLERANCE ***
            .faultTolerant()
            .skipLimit(skipLimit)  // Configurable skip limit (default: unlimited)
            .skip(Throwable.class)  // Skip any throwable (exceptions and errors like NoClassDefFoundError)
            .noSkip(OutOfMemoryError.class)  // Don't skip critical JVM errors
            .noSkip(StackOverflowError.class)  // Don't skip stack overflow errors

            // *** RETRY CONFIGURATION - CRITICAL FIX FOR ROLLBACKS ***
            .noRetry(Throwable.class)  // Disable retry by default (performance)
            // Enable retry ONLY for write failures (transaction rollbacks)
            .retryLimit(writeRetryLimit)  // Retry up to N times (default: 3)
            .retry(org.springframework.dao.TransientDataAccessException.class)  // DB lock/timeout
            .retry(org.springframework.dao.ConcurrencyFailureException.class)   // Concurrent access
            .retry(org.springframework.dao.DataIntegrityViolationException.class)  // Constraint violations
            .retry(org.springframework.transaction.TransactionException.class)  // Transaction errors
            .retry(java.sql.SQLException.class)  // General SQL errors (includes SQLite BUSY)
            // Exponential backoff: wait 2s, 4s, 8s between retries
            .backOffPolicy(new org.springframework.retry.backoff.ExponentialBackOffPolicy() {{
                setInitialInterval(writeRetryBackoffDelay);  // Start with 2 seconds
                setMaxInterval(writeRetryBackoffDelay * 4);  // Max 8 seconds
                setMultiplier(2.0);  // Double each time
            }})
            // Add retry listener to log all retry attempts
            .listener(retryListener)

            .processorNonTransactional()  // Prevent chunk rollback from re-processing items (saves ~2.5 hours per job)
            .listener(new DMSVectorSyncStepListener())
            .listener(skipListener)  // Task 2568750: Capture skip events for retry mechanism
            .listener(writeListener)  // CRITICAL: Capture transaction rollback events
            .build();
    }

    /**
     * Job execution listener
     */
    public static class DMSVectorSyncJobListener implements JobExecutionListener {

        private static final Logger logger = LogManager.getLogger(DMSVectorSyncJobListener.class);

        private final CheckpointManager checkpointManager;
        private final DMSSyncStatusManager syncStatusManager;
        private final BYOKConfigurationService byokConfigurationService;
        private final com.tiptech.dela.repository.DelaSQLiteRepository delaSQLiteRepository;
        private final com.tiptech.dela.service.DelaShardManager delaShardManager;

        public DMSVectorSyncJobListener(CheckpointManager checkpointManager,
                                        DMSSyncStatusManager syncStatusManager,
                                        BYOKConfigurationService byokConfigurationService,
                                        com.tiptech.dela.repository.DelaSQLiteRepository delaSQLiteRepository,
                                        com.tiptech.dela.service.DelaShardManager delaShardManager) {
            this.checkpointManager = checkpointManager;
            this.syncStatusManager = syncStatusManager;
            this.byokConfigurationService = byokConfigurationService;
            this.delaSQLiteRepository = delaSQLiteRepository;
            this.delaShardManager = delaShardManager;
        }

        @Override
        public void beforeJob(JobExecution jobExecution) {
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("  TIP DMS VECTOR SYNC BATCH JOB");
            logger.info("  Task 2536144: One-time sync of DMS documents to Vector DB");
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("Job ID: {}", jobExecution.getJobId());
            logger.info("Start Time: {}", jobExecution.getStartTime());

            // Bootstrap SQLite schema if startup init() was skipped (e.g. G_SETUP unreachable
            // at Tomcat startup time with a fresh dela.db). Idempotent — safe to call every run.
            if (delaSQLiteRepository != null) {
                delaSQLiteRepository.ensureSchemaInitialized();
            }
            if (delaShardManager != null) {
                delaShardManager.ensureShardingTablesExist();
            }

            // Force-refresh BYOK provider config from G_SETUP before job processes any documents.
            // This ensures the latest embedding/completion URLs and keys are loaded even if
            // the admin saved config AFTER Tomcat startup (bypassing the startup init() read).
            if (byokConfigurationService != null) {
                logger.info("BYOK: Force-refreshing provider configuration from G_SETUP...");
                byokConfigurationService.refreshConfig();
                logger.info("BYOK: Provider configuration refresh complete");
            }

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

                } else if (jobExecution.getStatus() == org.springframework.batch.core.BatchStatus.STOPPED) {
                    // Task 2577997: Handle graceful stop by user
                    // Checkpoint is preserved for restart
                    syncStatusManager.recordSyncStopped(
                        jobExecution.getId(),
                        (int) checkpoint.processedCount,
                        (int) checkpoint.successCount,
                        (int) checkpoint.failureCount,
                        (int) checkpoint.totalChunksCreated,
                        checkpoint.lastProcessedDmsn,
                        checkpoint.lastProcessedBusinessUnit
                    );

                    logger.warn("✓ Sync stopped by user - recorded in database");
                    logger.info("Job can be restarted from last checkpoint");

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
            logger.info("════════════════════════════════════════════════════════════════");
            logger.info("STEP: {} [COMPLETED]", stepExecution.getStepName());
            logger.info("════════════════════════════════════════════════════════════════");

            // Core metrics
            long readCount = stepExecution.getReadCount();
            long writeCount = stepExecution.getWriteCount();
            long skipCount = stepExecution.getSkipCount();
            long filterCount = stepExecution.getFilterCount();
            long commitCount = stepExecution.getCommitCount();
            long rollbackCount = stepExecution.getRollbackCount();

            logger.info("CORE METRICS:");
            logger.info("  Read Count:     {} (documents read from DB)", readCount);
            logger.info("  Write Count:    {} (documents written to vector DB)", writeCount);
            logger.info("  Skip Count:     {} (documents that failed with exceptions)", skipCount);
            logger.info("  Filter Count:   {} (documents filtered by processor returning null)", filterCount);
            logger.info("  Commit Count:   {}", commitCount);
            logger.info("  Rollback Count: {}", rollbackCount);

            // CRITICAL: Detect silent dropouts
            long expectedWrites = readCount - skipCount - filterCount;
            long actualWrites = writeCount;
            long silentDropouts = expectedWrites - actualWrites;

            logger.info("────────────────────────────────────────────────────────────────");
            logger.info("DROPOUT DETECTION:");
            logger.info("  Expected writes: {} (read - skip - filter)", expectedWrites);
            logger.info("  Actual writes:   {}", actualWrites);

            if (silentDropouts > 0) {
                logger.error("  ✗ SILENT DROPOUTS DETECTED: {} documents", silentDropouts);
                logger.error("  ✗ {} documents were read but NOT written and NOT skipped!", silentDropouts);
                logger.error("  ✗ This indicates a critical bug in multi-threaded processing");
            } else if (silentDropouts < 0) {
                logger.warn("  ⚠ Write count exceeds expected ({} extra writes)", Math.abs(silentDropouts));
                logger.warn("  ⚠ This may indicate duplicate processing");
            } else {
                logger.info("  ✓ No dropouts detected - all documents accounted for");
            }

            logger.info("════════════════════════════════════════════════════════════════");

            return stepExecution.getExitStatus();
        }
    }
}
