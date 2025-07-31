package com.tiptech.tipqaservices.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class LockCleanupService {

    private static final Logger logger = LogManager.getLogger(LockCleanupService.class);

    @Autowired
    private RecordLockService recordLockService;

    @Value("${lock.cleanup.batch.size:100}")
    private int cleanupBatchSize;

    @Value("${lock.cleanup.enabled:true}")
    private boolean cleanupEnabled;

    // Run cleanup every 5 minutes
    @Scheduled(fixedDelayString = "${lock.cleanup.interval.ms:300000}")
    public void cleanupExpiredLocks() {
        if (!cleanupEnabled) {
            return;
        }

        try {
            logger.debug("Starting scheduled lock cleanup...");
            
            int cleanedCount = recordLockService.cleanupExpiredLocks();
            
            if (cleanedCount > 0) {
                logger.info("Lock cleanup completed: {} expired locks cleaned up", cleanedCount);
            } else {
                logger.debug("Lock cleanup completed: no expired locks found");
            }
            
        } catch (Exception e) {
            logger.error("Error during scheduled lock cleanup: {}", e.getMessage(), e);
        }
    }

    // Run deadlock detection every 10 minutes
    @Scheduled(fixedDelayString = "${deadlock.detection.interval.ms:600000}")
    public void detectAndResolveDeadlocks() {
        if (!cleanupEnabled) {
            return;
        }

        try {
            logger.debug("Starting scheduled deadlock detection...");
            
            var result = recordLockService.detectAndResolveDeadlocks();
            
            if (result.getDeadlocksDetected()) {
                logger.warn("Deadlock detection completed: {} deadlocks detected, {} resolved", 
                    result.getDeadlockCount(), result.getResolvedCount());
            } else {
                logger.debug("Deadlock detection completed: no deadlocks found");
            }
            
        } catch (Exception e) {
            logger.error("Error during scheduled deadlock detection: {}", e.getMessage(), e);
        }
    }

    // Run lock monitoring every hour
    @Scheduled(fixedDelayString = "${lock.monitoring.interval.ms:3600000}")
    public void monitorLockStatistics() {
        if (!cleanupEnabled) {
            return;
        }

        try {
            logger.debug("Starting lock statistics monitoring...");
            
            var stats = recordLockService.getLockMonitoringStats();
            
            logger.info("Lock Statistics - Active: {}, Expired: {}, Conflicts: {}, Deadlocks: {}", 
                stats.getTotalActiveLocks(), 
                stats.getExpiredLocks(),
                stats.getTotalConflicts(),
                stats.getDeadlocksDetected());
            
            // Alert if there are concerning statistics
            if (stats.getTotalActiveLocks() > 1000) {
                logger.warn("High number of active locks detected: {}", stats.getTotalActiveLocks());
            }
            
            if (stats.getDeadlocksDetected() > 0) {
                logger.warn("Deadlocks detected in monitoring period: {}", stats.getDeadlocksDetected());
            }
            
        } catch (Exception e) {
            logger.error("Error during lock statistics monitoring: {}", e.getMessage(), e);
        }
    }

    // Manual trigger for cleanup (for admin purposes)
    public int forceCleanup() {
        try {
            logger.info("Manual lock cleanup triggered");
            return recordLockService.cleanupExpiredLocks();
        } catch (Exception e) {
            logger.error("Error during manual lock cleanup: {}", e.getMessage(), e);
            return 0;
        }
    }

    // Manual trigger for deadlock resolution
    public void forceDeadlockDetection() {
        try {
            logger.info("Manual deadlock detection triggered");
            var result = recordLockService.detectAndResolveDeadlocks();
            logger.info("Manual deadlock detection result: {} detected, {} resolved", 
                result.getDeadlockCount(), result.getResolvedCount());
        } catch (Exception e) {
            logger.error("Error during manual deadlock detection: {}", e.getMessage(), e);
        }
    }
}