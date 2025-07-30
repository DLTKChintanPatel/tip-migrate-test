/**
 * Redis-based Caching Service for Record Locks
 * Provides high-performance caching and pub/sub for record lock synchronization
 */
package com.tiptech.tipqaweb.performance.redis;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.concurrent.TimeUnit;
import java.util.Map;
import java.util.HashMap;
import java.util.Set;
import java.util.List;
import java.util.ArrayList;

@Service
public class RedisLockCacheService {
    
    private static final Logger logger = LoggerFactory.getLogger(RedisLockCacheService.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private ChannelTopic recordLockTopic;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    // Cache keys and prefixes
    private static final String LOCK_CACHE_PREFIX = "lock:";
    private static final String USER_LOCKS_PREFIX = "user_locks:";
    private static final String MODULE_LOCKS_PREFIX = "module_locks:";
    private static final String LOCK_STATS_PREFIX = "lock_stats:";
    
    // Cache timeouts
    private static final int LOCK_CACHE_TIMEOUT_MINUTES = 15;
    private static final int USER_LOCKS_TIMEOUT_MINUTES = 30;
    private static final int STATS_TIMEOUT_MINUTES = 60;
    
    /**
     * Cache record lock status with optimized key structure
     */
    public void cacheLockStatus(String moduleName, Long recordId, String businessUnit, RecordLockStatus status) {
        try {
            String lockKey = buildLockKey(moduleName, recordId, businessUnit);
            
            // Cache the lock status
            redisTemplate.opsForValue().set(lockKey, status, LOCK_CACHE_TIMEOUT_MINUTES, TimeUnit.MINUTES);
            
            // Add to user's lock set if locked
            if (status.isLocked()) {
                String userLocksKey = USER_LOCKS_PREFIX + status.getLockedBy();
                redisTemplate.opsForSet().add(userLocksKey, lockKey);
                redisTemplate.expire(userLocksKey, USER_LOCKS_TIMEOUT_MINUTES, TimeUnit.MINUTES);
                
                // Add to module's lock set
                String moduleLocksKey = MODULE_LOCKS_PREFIX + moduleName;
                redisTemplate.opsForSet().add(moduleLocksKey, lockKey);
                redisTemplate.expire(moduleLocksKey, USER_LOCKS_TIMEOUT_MINUTES, TimeUnit.MINUTES);
            }
            
            logger.debug("Cached lock status for key: {}", lockKey);
            
        } catch (Exception e) {
            logger.error("Error caching lock status for module: {}, recordId: {}", moduleName, recordId, e);
        }
    }
    
    /**
     * Retrieve cached lock status
     */
    public RecordLockStatus getCachedLockStatus(String moduleName, Long recordId, String businessUnit) {
        try {
            String lockKey = buildLockKey(moduleName, recordId, businessUnit);
            Object cached = redisTemplate.opsForValue().get(lockKey);
            
            if (cached instanceof RecordLockStatus) {
                logger.debug("Cache hit for lock key: {}", lockKey);
                return (RecordLockStatus) cached;
            }
            
        } catch (Exception e) {
            logger.error("Error retrieving cached lock status for module: {}, recordId: {}", moduleName, recordId, e);
        }
        
        return null;
    }
    
    /**
     * Cache multiple lock statuses in batch for performance
     */
    public void cacheBatchLockStatuses(String moduleName, String businessUnit, Map<Long, RecordLockStatus> lockStatuses) {
        try {
            Map<String, Object> batch = new HashMap<>();
            
            for (Map.Entry<Long, RecordLockStatus> entry : lockStatuses.entrySet()) {
                String lockKey = buildLockKey(moduleName, entry.getKey(), businessUnit);
                batch.put(lockKey, entry.getValue());
            }
            
            // Batch set with expiry
            redisTemplate.opsForValue().multiSet(batch);
            
            // Set expiry for each key (Redis doesn't support batch expire)
            for (String key : batch.keySet()) {
                redisTemplate.expire(key, LOCK_CACHE_TIMEOUT_MINUTES, TimeUnit.MINUTES);
            }
            
            logger.debug("Cached {} lock statuses in batch for module: {}", batch.size(), moduleName);
            
        } catch (Exception e) {
            logger.error("Error batch caching lock statuses for module: {}", moduleName, e);
        }
    }
    
    /**
     * Clear cached lock status
     */
    public void clearCachedLockStatus(String moduleName, Long recordId, String businessUnit) {
        try {
            String lockKey = buildLockKey(moduleName, recordId, businessUnit);
            redisTemplate.delete(lockKey);
            
            logger.debug("Cleared cached lock status for key: {}", lockKey);
            
        } catch (Exception e) {
            logger.error("Error clearing cached lock status for module: {}, recordId: {}", moduleName, recordId, e);
        }
    }
    
    /**
     * Get all locks held by a specific user (from cache)
     */
    public List<String> getUserLocks(String userId) {
        try {
            String userLocksKey = USER_LOCKS_PREFIX + userId;
            Set<Object> lockKeys = redisTemplate.opsForSet().members(userLocksKey);
            
            if (lockKeys != null) {
                List<String> locks = new ArrayList<>();
                for (Object key : lockKeys) {
                    locks.add(key.toString());
                }
                return locks;
            }
            
        } catch (Exception e) {
            logger.error("Error retrieving user locks for user: {}", userId, e);
        }
        
        return new ArrayList<>();
    }
    
    /**
     * Remove lock from user's lock set when released
     */
    public void removeLockFromUserSet(String userId, String moduleName, Long recordId, String businessUnit) {
        try {
            String lockKey = buildLockKey(moduleName, recordId, businessUnit);
            String userLocksKey = USER_LOCKS_PREFIX + userId;
            String moduleLocksKey = MODULE_LOCKS_PREFIX + moduleName;
            
            redisTemplate.opsForSet().remove(userLocksKey, lockKey);
            redisTemplate.opsForSet().remove(moduleLocksKey, lockKey);
            
            logger.debug("Removed lock {} from user {} sets", lockKey, userId);
            
        } catch (Exception e) {
            logger.error("Error removing lock from user sets for user: {}", userId, e);
        }
    }
    
    /**
     * Publish lock event to all WebSocket servers via Redis pub/sub
     */
    public void publishLockEvent(LockEvent lockEvent) {
        try {
            redisTemplate.convertAndSend(recordLockTopic.getTopic(), lockEvent);
            logger.debug("Published lock event: {}", lockEvent.getEventType());
            
        } catch (Exception e) {
            logger.error("Error publishing lock event", e);
        }
    }
    
    /**
     * Cache lock statistics for monitoring
     */
    public void updateLockStatistics(String moduleName, LockStatistics stats) {
        try {
            String statsKey = LOCK_STATS_PREFIX + moduleName;
            redisTemplate.opsForValue().set(statsKey, stats, STATS_TIMEOUT_MINUTES, TimeUnit.MINUTES);
            
        } catch (Exception e) {
            logger.error("Error updating lock statistics for module: {}", moduleName, e);
        }
    }
    
    /**
     * Get cached lock statistics
     */
    public LockStatistics getLockStatistics(String moduleName) {
        try {
            String statsKey = LOCK_STATS_PREFIX + moduleName;
            Object cached = redisTemplate.opsForValue().get(statsKey);
            
            if (cached instanceof LockStatistics) {
                return (LockStatistics) cached;
            }
            
        } catch (Exception e) {
            logger.error("Error retrieving lock statistics for module: {}", moduleName, e);
        }
        
        return new LockStatistics();
    }
    
    /**
     * Cleanup expired cache entries
     */
    public void cleanupExpiredCache() {
        try {
            // Get all lock keys
            Set<String> lockKeys = redisTemplate.keys(LOCK_CACHE_PREFIX + "*");
            
            if (lockKeys != null && !lockKeys.isEmpty()) {
                // Check which keys have expired
                List<String> expiredKeys = new ArrayList<>();
                
                for (String key : lockKeys) {
                    Long ttl = redisTemplate.getExpire(key, TimeUnit.SECONDS);
                    if (ttl != null && ttl <= 0) {
                        expiredKeys.add(key);
                    }
                }
                
                // Delete expired keys
                if (!expiredKeys.isEmpty()) {
                    redisTemplate.delete(expiredKeys);
                    logger.info("Cleaned up {} expired cache entries", expiredKeys.size());
                }
            }
            
        } catch (Exception e) {
            logger.error("Error cleaning up expired cache", e);
        }
    }
    
    /**
     * Check Redis connection health
     */
    public boolean isRedisHealthy() {
        try {
            redisTemplate.opsForValue().set("health_check", "ok", 30, TimeUnit.SECONDS);
            String result = (String) redisTemplate.opsForValue().get("health_check");
            return "ok".equals(result);
            
        } catch (Exception e) {
            logger.error("Redis health check failed", e);
            return false;
        }
    }
    
    /**
     * Build standardized cache key for lock
     */
    private String buildLockKey(String moduleName, Long recordId, String businessUnit) {
        return LOCK_CACHE_PREFIX + moduleName + ":" + recordId + ":" + businessUnit;
    }
}

/**
 * Lock event for pub/sub messaging
 */
class LockEvent {
    private String eventType; // ACQUIRED, RELEASED, EXPIRED
    private String moduleName;
    private Long recordId;
    private String businessUnit;
    private String userId;
    private String userName;
    private long timestamp;
    
    // Constructors, getters, and setters
    public LockEvent() {
        this.timestamp = System.currentTimeMillis();
    }
    
    public LockEvent(String eventType, String moduleName, Long recordId, String businessUnit, String userId, String userName) {
        this();
        this.eventType = eventType;
        this.moduleName = moduleName;
        this.recordId = recordId;
        this.businessUnit = businessUnit;
        this.userId = userId;
        this.userName = userName;
    }
    
    // Getters and setters
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    
    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    
    public Long getRecordId() { return recordId; }
    public void setRecordId(Long recordId) { this.recordId = recordId; }
    
    public String getBusinessUnit() { return businessUnit; }
    public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    
    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
}

/**
 * Lock statistics for monitoring
 */
class LockStatistics {
    private int activeLocks;
    private int totalLocks;
    private int expiredLocks;
    private double averageLockDuration;
    private long lastUpdated;
    
    public LockStatistics() {
        this.lastUpdated = System.currentTimeMillis();
    }
    
    // Getters and setters
    public int getActiveLocks() { return activeLocks; }
    public void setActiveLocks(int activeLocks) { this.activeLocks = activeLocks; }
    
    public int getTotalLocks() { return totalLocks; }
    public void setTotalLocks(int totalLocks) { this.totalLocks = totalLocks; }
    
    public int getExpiredLocks() { return expiredLocks; }
    public void setExpiredLocks(int expiredLocks) { this.expiredLocks = expiredLocks; }
    
    public double getAverageLockDuration() { return averageLockDuration; }
    public void setAverageLockDuration(double averageLockDuration) { this.averageLockDuration = averageLockDuration; }
    
    public long getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(long lastUpdated) { this.lastUpdated = lastUpdated; }
}