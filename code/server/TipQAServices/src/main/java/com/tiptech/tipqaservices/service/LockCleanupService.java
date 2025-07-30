// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LockCleanupReportDTO;
import com.tiptech.tipqaservices.dto.LockHealthMetricsDTO;
import com.tiptech.tipqaservices.dto.LockStatisticsDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

/**
 * Comprehensive lock cleanup and maintenance service
 * Handles orphaned lock detection, session-based cleanup, Redis management,
 * health monitoring, statistics, and disaster recovery
 */
@Service
@Transactional
public class LockCleanupService {

    private static final Logger logger = LogManager.getLogger(LockCleanupService.class);

    @Autowired
    private RecordLockingDAO recordLockingDAO;

    @Autowired
    private LicenseDAO licenseDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;

    @Value("${lock.cleanup.orphaned.threshold.minutes:30}")
    private int orphanedLockThresholdMinutes;

    @Value("${lock.cleanup.session.timeout.minutes:120}")
    private int sessionTimeoutMinutes;

    @Value("${lock.cleanup.redis.ttl.hours:4}")
    private int redisLockTtlHours;

    @Value("${lock.cleanup.batch.size:100}")
    private int cleanupBatchSize;

    @Value("${lock.cleanup.enabled:true}")
    private boolean cleanupEnabled;

    private static final String REDIS_LOCK_PREFIX = "lock_record_";
    private static final String REDIS_SESSION_PREFIX = "session_locks_";
    private static final String REDIS_STATS_KEY = "lock_statistics";

    /**
     * Scheduled job to detect and remove orphaned locks
     * Runs every 15 minutes
     */
    @Scheduled(fixedRate = 900000) // 15 minutes
    public void cleanupOrphanedLocks() {
        if (!cleanupEnabled) {
            logger.debug("Lock cleanup is disabled, skipping orphaned lock cleanup");
            return;
        }

        logger.info("Starting orphaned lock cleanup job");
        try {
            LockCleanupReportDTO report = performOrphanedLockCleanup();
            logger.info("Orphaned lock cleanup completed. Removed {} locks, failed {} cleanups", 
                       report.getLocksRemoved(), report.getFailedCleanups());
                       
            // Update Redis statistics
            updateLockStatistics("orphaned_cleanup", report.getLocksRemoved());
            
        } catch (Exception e) {
            logger.error("Error during orphaned lock cleanup", e);
        }
    }

    /**
     * Scheduled job for session timeout-based lock cleanup
     * Runs every 10 minutes
     */
    @Scheduled(fixedRate = 600000) // 10 minutes
    public void cleanupSessionTimeoutLocks() {
        if (!cleanupEnabled) {
            logger.debug("Lock cleanup is disabled, skipping session timeout cleanup");
            return;
        }

        logger.info("Starting session timeout lock cleanup job");
        try {
            LockCleanupReportDTO report = performSessionTimeoutCleanup();
            logger.info("Session timeout cleanup completed. Removed {} locks, failed {} cleanups", 
                       report.getLocksRemoved(), report.getFailedCleanups());
                       
            // Update Redis statistics
            updateLockStatistics("session_timeout_cleanup", report.getLocksRemoved());
            
        } catch (Exception e) {
            logger.error("Error during session timeout cleanup", e);
        }
    }

    /**
     * Scheduled job for Redis key expiration and cleanup
     * Runs every 5 minutes
     */
    @Scheduled(fixedRate = 300000) // 5 minutes
    public void cleanupRedisLocks() {
        if (!cleanupEnabled || redisTemplate == null) {
            logger.debug("Redis cleanup disabled or Redis not available");
            return;
        }

        logger.info("Starting Redis lock cleanup job");
        try {
            LockCleanupReportDTO report = performRedisLockCleanup();
            logger.info("Redis lock cleanup completed. Cleaned {} keys, failed {} cleanups", 
                       report.getRedisKeysProcessed(), report.getFailedCleanups());
                       
            // Update Redis statistics
            updateLockStatistics("redis_cleanup", report.getRedisKeysProcessed());
            
        } catch (Exception e) {
            logger.error("Error during Redis lock cleanup", e);
        }
    }

    /**
     * Main method for orphaned lock detection and removal
     */
    public LockCleanupReportDTO performOrphanedLockCleanup() {
        LockCleanupReportDTO report = new LockCleanupReportDTO();
        report.setCleanupType("ORPHANED_LOCKS");
        report.setStartTime(dateUtils.getCurrentUTCDate());

        try {
            // Calculate threshold date for orphaned locks
            Calendar threshold = Calendar.getInstance();
            threshold.add(Calendar.MINUTE, -orphanedLockThresholdMinutes);
            Date thresholdDate = threshold.getTime();

            // Get all business units
            List<String> allBusinessUnits = businessUnitService.getAllBusinessUnits();
            
            // Find potentially orphaned locks
            List<GLockFile> orphanedLocks = recordLockingDAO.getRecordLocks(
                null, null, null, thresholdDate, null, "T", null, allBusinessUnits);

            report.setLocksFound(orphanedLocks.size());
            logger.info("Found {} potentially orphaned locks older than {} minutes", 
                       orphanedLocks.size(), orphanedLockThresholdMinutes);

            int removed = 0;
            int failed = 0;

            // Process locks in batches
            for (int i = 0; i < orphanedLocks.size(); i += cleanupBatchSize) {
                int endIndex = Math.min(i + cleanupBatchSize, orphanedLocks.size());
                List<GLockFile> batch = orphanedLocks.subList(i, endIndex);
                
                for (GLockFile lock : batch) {
                    try {
                        if (isLockOrphaned(lock)) {
                            if (removeLockRecord(lock)) {
                                removed++;
                                // Clean Redis entry if exists
                                cleanupRedisLockEntry(lock);
                            } else {
                                failed++;
                            }
                        }
                    } catch (Exception e) {
                        logger.error("Error processing orphaned lock: {}", lock.getGLockFilePk(), e);
                        failed++;
                    }
                }
            }

            report.setLocksRemoved(removed);
            report.setFailedCleanups(failed);
            report.setEndTime(dateUtils.getCurrentUTCDate());
            report.setSuccess(true);

        } catch (Exception e) {
            logger.error("Error in orphaned lock cleanup", e);
            report.setSuccess(false);
            report.setErrorMessage(e.getMessage());
        }

        return report;
    }

    /**
     * Session timeout-based lock cleanup
     */
    public LockCleanupReportDTO performSessionTimeoutCleanup() {
        LockCleanupReportDTO report = new LockCleanupReportDTO();
        report.setCleanupType("SESSION_TIMEOUT");
        report.setStartTime(dateUtils.getCurrentUTCDate());

        try {
            // Calculate session timeout threshold
            Calendar threshold = Calendar.getInstance();
            threshold.add(Calendar.MINUTE, -sessionTimeoutMinutes);
            Date thresholdDate = threshold.getTime();

            List<String> allBusinessUnits = businessUnitService.getAllBusinessUnits();
            List<GLockFile> timeoutLocks = recordLockingDAO.getRecordLocks(
                null, null, null, thresholdDate, null, "T", null, allBusinessUnits);

            report.setLocksFound(timeoutLocks.size());
            
            int removed = 0;
            int failed = 0;

            for (GLockFile lock : timeoutLocks) {
                try {
                    // Check if session is still active
                    boolean sessionActive = licenseDAO.getUserAlreadyLoggedIn(lock.getSessionId());
                    
                    if (!sessionActive) {
                        if (removeLockRecord(lock)) {
                            removed++;
                            cleanupRedisLockEntry(lock);
                            // Publish unlock event
                            publishUnlockEvent(lock);
                        } else {
                            failed++;
                        }
                    }
                } catch (Exception e) {
                    logger.error("Error processing session timeout lock: {}", lock.getGLockFilePk(), e);
                    failed++;
                }
            }

            report.setLocksRemoved(removed);
            report.setFailedCleanups(failed);
            report.setEndTime(dateUtils.getCurrentUTCDate());
            report.setSuccess(true);

        } catch (Exception e) {
            logger.error("Error in session timeout cleanup", e);
            report.setSuccess(false);
            report.setErrorMessage(e.getMessage());
        }

        return report;
    }

    /**
     * Redis key expiration and cleanup
     */
    public LockCleanupReportDTO performRedisLockCleanup() {
        LockCleanupReportDTO report = new LockCleanupReportDTO();
        report.setCleanupType("REDIS_CLEANUP");
        report.setStartTime(dateUtils.getCurrentUTCDate());

        if (redisTemplate == null) {
            report.setSuccess(false);
            report.setErrorMessage("Redis not available");
            return report;
        }

        try {
            // Find all lock-related keys
            Set<String> lockKeys = redisTemplate.keys(REDIS_LOCK_PREFIX + "*");
            Set<String> sessionKeys = redisTemplate.keys(REDIS_SESSION_PREFIX + "*");
            
            int processedKeys = 0;
            int failed = 0;

            // Cleanup expired lock keys
            for (String key : lockKeys) {
                try {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl <= 0) {
                        redisTemplate.delete(key);
                        processedKeys++;
                    } else if (ttl != null && ttl > redisLockTtlHours * 3600) {
                        // Reset TTL if it's too long
                        redisTemplate.expire(key, redisLockTtlHours, TimeUnit.HOURS);
                    }
                } catch (Exception e) {
                    logger.error("Error processing Redis lock key: {}", key, e);
                    failed++;
                }
            }

            // Cleanup session lock keys
            for (String key : sessionKeys) {
                try {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl <= 0) {
                        redisTemplate.delete(key);
                        processedKeys++;
                    }
                } catch (Exception e) {
                    logger.error("Error processing Redis session key: {}", key, e);
                    failed++;
                }
            }

            report.setRedisKeysProcessed(processedKeys);
            report.setFailedCleanups(failed);
            report.setEndTime(dateUtils.getCurrentUTCDate());
            report.setSuccess(true);

        } catch (Exception e) {
            logger.error("Error in Redis cleanup", e);
            report.setSuccess(false);
            report.setErrorMessage(e.getMessage());
        }

        return report;
    }

    /**
     * Manual lock override for administrators
     */
    public SuccessDTO forceUnlockRecord(Long lockSn, String moduleCode, String businessUnit, String adminUserId, String reason) {
        SuccessDTO result = new SuccessDTO();
        
        try {
            logger.info("Admin {} attempting force unlock for record {} module {} BU {}", 
                       adminUserId, lockSn, moduleCode, businessUnit);

            List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
            List<GLockFile> locks = recordLockingDAO.getRecordLocks(
                lockSn, null, null, null, moduleCode, "T", null, businessUnits);

            if (locks.isEmpty()) {
                result.setSuccess(false);
                result.setMessage("No locked record found for the specified criteria");
                return result;
            }

            int unlockedCount = 0;
            for (GLockFile lock : locks) {
                if (removeLockRecord(lock)) {
                    unlockedCount++;
                    cleanupRedisLockEntry(lock);
                    publishUnlockEvent(lock);
                    
                    // Log admin override action
                    logger.warn("ADMIN_OVERRIDE: User {} force unlocked record {} module {} originally locked by {} on {}. Reason: {}", 
                               adminUserId, lockSn, moduleCode, lock.getLockBy(), lock.getLockDate(), reason);
                }
            }

            result.setSuccess(unlockedCount > 0);
            result.setMessage(String.format("Force unlocked %d lock(s)", unlockedCount));
            
            // Update statistics
            updateLockStatistics("admin_override", unlockedCount);

        } catch (Exception e) {
            logger.error("Error in force unlock", e);
            result.setSuccess(false);
            result.setMessage("Error performing force unlock: " + e.getMessage());
        }

        return result;
    }

    /**
     * Get lock health monitoring report
     */
    public LockHealthMetricsDTO getLockHealthMetrics() {
        LockHealthMetricsDTO metrics = new LockHealthMetricsDTO();
        
        try {
            List<String> allBusinessUnits = businessUnitService.getAllBusinessUnits();
            
            // Get all active locks
            List<GLockFile> activeLocks = recordLockingDAO.getRecordLocks(
                null, null, null, null, null, "T", null, allBusinessUnits);

            metrics.setTotalActiveLocks(activeLocks.size());

            // Calculate metrics
            Date now = dateUtils.getCurrentUTCDate();
            Calendar orphanThreshold = Calendar.getInstance();
            orphanThreshold.add(Calendar.MINUTE, -orphanedLockThresholdMinutes);
            
            Calendar staleThreshold = Calendar.getInstance();
            staleThreshold.add(Calendar.HOUR, -1);

            int orphanedCount = 0;
            int staleCount = 0;
            Map<String, Integer> locksByModule = new HashMap<>();
            Map<String, Integer> locksByUser = new HashMap<>();

            for (GLockFile lock : activeLocks) {
                // Count orphaned locks
                if (lock.getLockDate().before(orphanThreshold.getTime())) {
                    if (isLockOrphaned(lock)) {
                        orphanedCount++;
                    }
                }

                // Count stale locks
                if (lock.getLockDate().before(staleThreshold.getTime())) {
                    staleCount++;
                }

                // Count by module
                locksByModule.merge(lock.getModuleCode(), 1, Integer::sum);

                // Count by user
                locksByUser.merge(lock.getLockBy(), 1, Integer::sum);
            }

            metrics.setOrphanedLocks(orphanedCount);
            metrics.setStaleLocks(staleCount);
            metrics.setLocksByModule(locksByModule);
            metrics.setLocksByUser(locksByUser);
            metrics.setHealthScore(calculateHealthScore(metrics));
            metrics.setGeneratedAt(now);

            // Add Redis metrics if available
            if (redisTemplate != null) {
                try {
                    Set<String> redisLockKeys = redisTemplate.keys(REDIS_LOCK_PREFIX + "*");
                    metrics.setRedisLockKeys(redisLockKeys != null ? redisLockKeys.size() : 0);
                } catch (Exception e) {
                    logger.warn("Could not retrieve Redis metrics", e);
                }
            }

        } catch (Exception e) {
            logger.error("Error generating lock health metrics", e);
            metrics.setError("Error generating metrics: " + e.getMessage());
        }

        return metrics;
    }

    /**
     * Get lock usage statistics
     */
    public LockStatisticsDTO getLockStatistics(Date fromDate, Date toDate) {
        LockStatisticsDTO stats = new LockStatisticsDTO();
        
        try {
            List<String> allBusinessUnits = businessUnitService.getAllBusinessUnits();
            
            // Get locks within date range
            List<GLockFile> locks = recordLockingDAO.getRecordLocks(
                null, null, fromDate, toDate, null, null, null, allBusinessUnits);

            stats.setTotalLocks(locks.size());
            stats.setFromDate(fromDate);
            stats.setToDate(toDate);

            // Calculate statistics
            Map<String, Integer> moduleStats = new HashMap<>();
            Map<String, Integer> userStats = new HashMap<>();
            Map<String, Integer> businessUnitStats = new HashMap<>();
            
            int avgLockDuration = 0;
            List<Integer> durations = new ArrayList<>();

            for (GLockFile lock : locks) {
                moduleStats.merge(lock.getModuleCode(), 1, Integer::sum);
                userStats.merge(lock.getLockBy(), 1, Integer::sum);
                businessUnitStats.merge(lock.getBusinessUnit(), 1, Integer::sum);

                // Calculate duration if lock is released
                if ("F".equals(lock.getRecordLocked()) && lock.getLockDate() != null) {
                    // Note: This is approximate since we don't store unlock time
                    // In real implementation, you'd want to track unlock times
                    long duration = System.currentTimeMillis() - lock.getLockDate().getTime();
                    durations.add((int) (duration / 60000)); // Convert to minutes
                }
            }

            if (!durations.isEmpty()) {
                avgLockDuration = durations.stream().mapToInt(Integer::intValue).sum() / durations.size();
            }

            stats.setModuleStatistics(moduleStats);
            stats.setUserStatistics(userStats);
            stats.setBusinessUnitStatistics(businessUnitStats);
            stats.setAverageLockDurationMinutes(avgLockDuration);
            stats.setGeneratedAt(dateUtils.getCurrentUTCDate());

            // Get Redis statistics if available
            if (redisTemplate != null) {
                try {
                    Object redisStats = redisTemplate.opsForValue().get(REDIS_STATS_KEY);
                    if (redisStats instanceof Map) {
                        stats.setRedisStatistics((Map<String, Object>) redisStats);
                    }
                } catch (Exception e) {
                    logger.warn("Could not retrieve Redis statistics", e);
                }
            }

        } catch (Exception e) {
            logger.error("Error generating lock statistics", e);
            stats.setError("Error generating statistics: " + e.getMessage());
        }

        return stats;
    }

    /**
     * Disaster recovery: cleanup all locks for a specific session or user
     */
    public SuccessDTO performDisasterRecovery(String sessionId, String userId, String businessUnit, String reason) {
        SuccessDTO result = new SuccessDTO();
        
        try {
            logger.warn("DISASTER_RECOVERY: Starting recovery for sessionId={}, userId={}, BU={}, reason={}", 
                       sessionId, userId, businessUnit, reason);

            List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
            List<GLockFile> locksToClean = recordLockingDAO.getRecordLocks(
                null, userId, null, null, null, "T", null, businessUnits);

            int cleanedCount = 0;
            for (GLockFile lock : locksToClean) {
                // Additional check for session ID if provided
                if (sessionId != null && !sessionId.equals(lock.getSessionId())) {
                    continue;
                }

                if (removeLockRecord(lock)) {
                    cleanedCount++;
                    cleanupRedisLockEntry(lock);
                    publishUnlockEvent(lock);
                }
            }

            result.setSuccess(true);
            result.setMessage(String.format("Disaster recovery completed. Cleaned %d locks", cleanedCount));
            
            logger.warn("DISASTER_RECOVERY: Completed. Cleaned {} locks", cleanedCount);
            updateLockStatistics("disaster_recovery", cleanedCount);

        } catch (Exception e) {
            logger.error("Error in disaster recovery", e);
            result.setSuccess(false);
            result.setMessage("Disaster recovery failed: " + e.getMessage());
        }

        return result;
    }

    // Private helper methods

    private boolean isLockOrphaned(GLockFile lock) {
        try {
            // Check if the session is still active
            if (lock.getSessionId() != null) {
                boolean sessionActive = licenseDAO.getUserAlreadyLoggedIn(lock.getSessionId());
                return !sessionActive;
            }
            return true;
        } catch (Exception e) {
            logger.warn("Error checking if lock is orphaned: {}", lock.getGLockFilePk(), e);
            return false;
        }
    }

    private boolean removeLockRecord(GLockFile lock) {
        try {
            return recordLockingDAO.deleteRecordLock(lock);
        } catch (Exception e) {
            logger.error("Error removing lock record: {}", lock.getGLockFilePk(), e);
            return false;
        }
    }

    private void cleanupRedisLockEntry(GLockFile lock) {
        if (redisTemplate == null) return;

        try {
            String lockKey = REDIS_LOCK_PREFIX + lock.getModuleCode() + "_" + lock.getLockSn() + "_" + lock.getBusinessUnit();
            redisTemplate.delete(lockKey);
            
            String sessionKey = REDIS_SESSION_PREFIX + lock.getSessionId();
            redisTemplate.opsForSet().remove(sessionKey, lockKey);
            
        } catch (Exception e) {
            logger.warn("Error cleaning Redis entry for lock: {}", lock.getGLockFilePk(), e);
        }
    }

    private void publishUnlockEvent(GLockFile lock) {
        try {
            if (redisTemplate != null) {
                String channel = "lock_record";
                Map<String, Object> event = new HashMap<>();
                event.put("action", "unlock");
                event.put("moduleCode", lock.getModuleCode());
                event.put("lockSn", lock.getLockSn());
                event.put("businessUnit", lock.getBusinessUnit());
                event.put("lockBy", lock.getLockBy());
                event.put("timestamp", dateUtils.getCurrentUTCDate());
                
                redisTemplate.convertAndSend(channel, event);
            }
        } catch (Exception e) {
            logger.warn("Error publishing unlock event for lock: {}", lock.getGLockFilePk(), e);
        }
    }

    private void updateLockStatistics(String operationType, int count) {
        if (redisTemplate == null) return;

        try {
            String key = REDIS_STATS_KEY;
            String field = operationType + "_" + dateUtils.getCurrentUTCDate().toString().substring(0, 10); // Daily stats
            redisTemplate.opsForHash().increment(key, field, count);
            redisTemplate.expire(key, 30, TimeUnit.DAYS); // Keep stats for 30 days
        } catch (Exception e) {
            logger.warn("Error updating lock statistics", e);
        }
    }

    private double calculateHealthScore(LockHealthMetricsDTO metrics) {
        if (metrics.getTotalActiveLocks() == 0) {
            return 100.0; // Perfect score if no locks
        }

        double orphanedRatio = (double) metrics.getOrphanedLocks() / metrics.getTotalActiveLocks();
        double staleRatio = (double) metrics.getStaleLocks() / metrics.getTotalActiveLocks();
        
        // Health score based on orphaned and stale lock ratios
        double score = 100.0 - (orphanedRatio * 50) - (staleRatio * 30);
        return Math.max(0.0, Math.min(100.0, score));
    }
}