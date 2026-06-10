package com.tiptech.dela.batch;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.io.File;
import java.io.IOException;
import java.util.Date;

/**
 * Manages checkpoint file for resume capability
 *
 * Checkpoint stored at dela_sync_checkpoint.json in TipQA/logs directory.
 * Saves progress after each batch for resumability.
 * Task 2536144: One-time sync of DMS documents to Vector DB
 * Task 2568751: Move batch job logs to TipQA/logs directory
 *
 * THREAD SAFETY:
 * - All public methods are synchronized via lock object
 * - Safe for concurrent access from multiple processing threads
 * - File I/O is serialized to prevent corruption
 *
 * @author Ragini Khandelwal
 * @version 1.0.0 (Thread-safe)
 */
@Component
@Lazy
public class CheckpointManager {

    private static final Logger logger = LogManager.getLogger(CheckpointManager.class);
    private static final String CHECKPOINT_FILE = System.getProperty("catalina.home") + "/TipQA/logs/dela_sync_checkpoint.json";

    private final ObjectMapper objectMapper;
    private CheckpointData checkpoint;
    private final Object lock = new Object();

    // Read checkpoint frequency from properties (default: 5 for testing, can be 10+ for production)
    @Value("${dms.sync.checkpoint.frequency:5}")
    private int checkpointFrequency;

    // Auto-reset checkpoint on job start (for testing/reprocessing)
    @Value("${dms.sync.checkpoint.auto.reset:true}")
    private boolean autoReset;

    public CheckpointManager() {
        this.objectMapper = new ObjectMapper();
        this.objectMapper.enable(SerializationFeature.INDENT_OUTPUT);
        this.objectMapper.setDateFormat(new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'"));
    }

    @PostConstruct
    public void init() {
        loadCheckpoint();
    }

    /**
     * Load checkpoint from file or create new
     */
    public void loadCheckpoint() {
        synchronized (lock) {
            File file = new File(CHECKPOINT_FILE);

            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("DEBUG: CheckpointManager.loadCheckpoint() CALLED");
            logger.info("DEBUG: Checkpoint file path: {}", file.getAbsolutePath());
            logger.info("DEBUG: File exists: {}", file.exists());
            logger.info("DEBUG: Auto-reset enabled: {}", autoReset);
            logger.info("═══════════════════════════════════════════════════════════════");

            // Auto-reset: Delete checkpoint file if auto-reset is enabled
            if (autoReset && file.exists()) {
                logger.warn("⚠ AUTO-RESET ENABLED: Deleting checkpoint file for fresh start");
                boolean deleted = file.delete();
                if (deleted) {
                    logger.info("✓ Checkpoint file deleted successfully");
                } else {
                    logger.error("✗ Failed to delete checkpoint file");
                }
            }

            if (file.exists() && !autoReset) {
                try {
                    checkpoint = objectMapper.readValue(file, CheckpointData.class);
                    logger.info("✓ Found checkpoint: {}", CHECKPOINT_FILE);
                    logger.info("✓ Resuming from DMSN: {}", checkpoint.lastProcessedDmsn);
                    logger.info("  Previous progress: {}/{} ({} success, {} failed)",
                        checkpoint.processedCount, checkpoint.totalDocuments,
                        checkpoint.successCount, checkpoint.failureCount);
                } catch (IOException e) {
                    logger.warn("Failed to load checkpoint, starting fresh: {}", e.getMessage());
                    checkpoint = new CheckpointData();
                }
            } else {
                logger.info("No checkpoint found, starting from beginning");
                checkpoint = new CheckpointData();
                checkpoint.startTime = new Date();
            }
        }
    }

    /**
     * Update progress after processing a document
     */
    public void updateProgress(long dmsn, String businessUnit, String status, int chunksCreated) {
        synchronized (lock) {
        	// Task 2588926: always retain highest DMSN and its paired BU across all writer threads
            // FORWARD-ONLY: only advance lastProcessedDmsn when dmsn is strictly higher.
            // This prevents two regression scenarios:
            //   1. The writer iterates chunk items in ASC DMSN order; after a process-skip
            //      advances the checkpoint to N, a subsequent writer call for DMSN < N must
            //      not pull the checkpoint backward.
            //   2. In multi-threaded mode, chunks from different threads complete in arbitrary
            //      order; the highest committed DMSN must always be preserved.
            // The SkipListener now calls this method for process-skipped items so that
            // their DMSN is checkpointed even though they never reach the writer —
            // breaking the infinite re-read loop (DMSN > lastProcessedDmsn kept returning them).
            //if (dmsn >= checkpoint.lastProcessedDmsn) { //commenting out due to conflict of ragini's changes
            if (dmsn > checkpoint.lastProcessedDmsn) {
                checkpoint.lastProcessedDmsn = dmsn;
                checkpoint.lastProcessedBusinessUnit = businessUnit;
            }
            checkpoint.processedCount++;
            checkpoint.totalChunksCreated += chunksCreated;

            if ("SUCCESS".equals(status)) {
                checkpoint.successCount++;
            } else {
                checkpoint.failureCount++;
            }

            checkpoint.lastUpdateTime = new Date();

            // Calculate average
            if (checkpoint.successCount > 0) {
                checkpoint.averageChunksPerDoc =
                    (double) checkpoint.totalChunksCreated / checkpoint.successCount;
            }

            // Save checkpoint based on configured frequency
            // Property: dms.sync.checkpoint.frequency (default: 5)
            // For testing: Set to 1 to save after every document
            // For production: Set to 10-50 based on failure rate and performance requirements
            if (checkpoint.processedCount % checkpointFrequency == 0) {
                save();
            }
        }
    }

    /**
     * Save checkpoint to file
     */
    public void save() {
        synchronized (lock) {
            try {
                objectMapper.writerWithDefaultPrettyPrinter()
                    .writeValue(new File(CHECKPOINT_FILE), checkpoint);
                logger.debug("Checkpoint saved: DMSN:{}, Progress:{}/{}",
                    checkpoint.lastProcessedDmsn, checkpoint.processedCount, checkpoint.totalDocuments);
            } catch (IOException e) {
                logger.error("Failed to save checkpoint: {}", e.getMessage());
            }
        }
    }

    /**
     * Set total document count at job start
     * Called once from reader after COUNT(*) query so status API can show progress percentage
     */
    public void setTotalDocuments(long totalDocuments) {
        synchronized (lock) {
            checkpoint.totalDocuments = totalDocuments;
            logger.info("Total documents to process: {}", totalDocuments);
        }
    }

    /**
     * Get last processed DMSN for resume
     */
    public long getLastProcessedDmsn() {
        synchronized (lock) {
            long dmsn = checkpoint != null ? checkpoint.lastProcessedDmsn : 0;
            logger.debug("DEBUG: getLastProcessedDmsn() returning: {}", dmsn);
            return dmsn;
        }
    }

    /**
     * Get current checkpoint data
     */
    public CheckpointData getCheckpoint() {
        synchronized (lock) {
            return checkpoint;
        }
    }

    /**
     * Mark job as complete
     */
    public void markComplete() {
        synchronized (lock) {
            checkpoint.endTime = new Date();
            checkpoint.status = "COMPLETED";
            save();

            logger.info("═══════════════════════════════════════════════════");
            logger.info("  CHECKPOINT - FINAL STATUS");
            logger.info("═══════════════════════════════════════════════════");
            logger.info("Total processed: {}", checkpoint.processedCount);
            logger.info("Success: {} ({} %)", checkpoint.successCount,
                String.format("%.2f", 100.0 * checkpoint.successCount / checkpoint.processedCount));
            logger.info("Failed: {} ({} %)", checkpoint.failureCount,
                String.format("%.2f", 100.0 * checkpoint.failureCount / checkpoint.processedCount));
            logger.info("Total chunks: {}", checkpoint.totalChunksCreated);
            logger.info("Avg chunks/doc: {}", String.format("%.1f", checkpoint.averageChunksPerDoc));
            logger.info("═══════════════════════════════════════════════════");
        }
    }

    /**
     * Reset checkpoint for fresh job start
     * Task 2591407: Reset checkpoint when starting a fresh job (not a restart)
     *
     * Called when:
     * - Starting a new job (not restart) after previous job completed/failed
     * - Allows job to start from DMSN 0 instead of continuing from old checkpoint
     */
    public void resetCheckpoint() {
        synchronized (lock) {
            logger.info("═══════════════════════════════════════════════════");
            logger.info("  RESETTING CHECKPOINT FOR FRESH JOB START");
            logger.info("═══════════════════════════════════════════════════");
            logger.info("Previous checkpoint: DMSN {}, processed {}, status {}",
                checkpoint != null ? checkpoint.lastProcessedDmsn : 0,
                checkpoint != null ? checkpoint.processedCount : 0,
                checkpoint != null ? checkpoint.status : "null");

            checkpoint = new CheckpointData();
            checkpoint.startTime = new Date();
            save();

            logger.info("✓ Checkpoint reset to initial state (lastProcessedDmsn: 0)");
            logger.info("═══════════════════════════════════════════════════");
        }
    }

    @PreDestroy
    public void cleanup() {
        save();
        logger.info("Final checkpoint saved on shutdown");
    }

    /**
     * Checkpoint data structure
     */
    public static class CheckpointData {
        public Date startTime;
        public Date endTime;
        public Date lastUpdateTime;
        public long lastProcessedDmsn = 0;
        public String lastProcessedBusinessUnit;
        public long totalDocuments = 0;
        public long processedCount = 0;
        public long successCount = 0;
        public long failureCount = 0;
        public long totalChunksCreated = 0;
        public double averageChunksPerDoc = 0.0;
        public String status = "RUNNING";

        // Getters and setters required for Jackson
        public Date getStartTime() { return startTime; }
        public void setStartTime(Date startTime) { this.startTime = startTime; }

        public Date getEndTime() { return endTime; }
        public void setEndTime(Date endTime) { this.endTime = endTime; }

        public Date getLastUpdateTime() { return lastUpdateTime; }
        public void setLastUpdateTime(Date lastUpdateTime) { this.lastUpdateTime = lastUpdateTime; }

        public long getLastProcessedDmsn() { return lastProcessedDmsn; }
        public void setLastProcessedDmsn(long lastProcessedDmsn) { this.lastProcessedDmsn = lastProcessedDmsn; }

        public String getLastProcessedBusinessUnit() { return lastProcessedBusinessUnit; }
        public void setLastProcessedBusinessUnit(String lastProcessedBusinessUnit) {
            this.lastProcessedBusinessUnit = lastProcessedBusinessUnit;
        }

        public long getTotalDocuments() { return totalDocuments; }
        public void setTotalDocuments(long totalDocuments) { this.totalDocuments = totalDocuments; }

        public long getProcessedCount() { return processedCount; }
        public void setProcessedCount(long processedCount) { this.processedCount = processedCount; }

        public long getSuccessCount() { return successCount; }
        public void setSuccessCount(long successCount) { this.successCount = successCount; }

        public long getFailureCount() { return failureCount; }
        public void setFailureCount(long failureCount) { this.failureCount = failureCount; }

        public long getTotalChunksCreated() { return totalChunksCreated; }
        public void setTotalChunksCreated(long totalChunksCreated) { this.totalChunksCreated = totalChunksCreated; }

        public double getAverageChunksPerDoc() { return averageChunksPerDoc; }
        public void setAverageChunksPerDoc(double averageChunksPerDoc) {
            this.averageChunksPerDoc = averageChunksPerDoc;
        }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
