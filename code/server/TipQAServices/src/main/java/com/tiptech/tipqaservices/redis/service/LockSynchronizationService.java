package com.tiptech.tipqaservices.redis.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.TimeUnit;

/**
 * Service for managing distributed locks using Redis
 * Prevents concurrent editing conflicts across multiple WebSocket servers
 */
@Service
public class LockSynchronizationService {

    private static final Logger logger = LogManager.getLogger(LockSynchronizationService.class);
    
    private static final String LOCK_PREFIX = "lock:record:";
    private static final String LOCK_INFO_PREFIX = "lock:info:";
    private static final long DEFAULT_LOCK_TTL_SECONDS = 300; // 5 minutes
    private static final long LOCK_REFRESH_INTERVAL_SECONDS = 60; // 1 minute
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private LockEventPublisher lockEventPublisher;

    // Lua script for atomic lock acquisition
    private static final String ACQUIRE_LOCK_SCRIPT = 
        "local lockKey = KEYS[1] " +
        "local infoKey = KEYS[2] " +
        "local lockValue = ARGV[1] " +
        "local ttl = tonumber(ARGV[2]) " +
        "local lockInfo = ARGV[3] " +
        "if redis.call('EXISTS', lockKey) == 0 then " +
        "  redis.call('SET', lockKey, lockValue, 'EX', ttl) " +
        "  redis.call('SET', infoKey, lockInfo, 'EX', ttl) " +
        "  return 1 " +
        "else " +
        "  return 0 " +
        "end";

    // Lua script for atomic lock release
    private static final String RELEASE_LOCK_SCRIPT = 
        "local lockKey = KEYS[1] " +
        "local infoKey = KEYS[2] " +
        "local lockValue = ARGV[1] " +
        "if redis.call('GET', lockKey) == lockValue then " +
        "  redis.call('DEL', lockKey, infoKey) " +
        "  return 1 " +
        "else " +
        "  return 0 " +
        "end";

    // Lua script for atomic lock refresh
    private static final String REFRESH_LOCK_SCRIPT = 
        "local lockKey = KEYS[1] " +
        "local infoKey = KEYS[2] " +
        "local lockValue = ARGV[1] " +
        "local ttl = tonumber(ARGV[2]) " +
        "local lockInfo = ARGV[3] " +
        "if redis.call('GET', lockKey) == lockValue then " +
        "  redis.call('EXPIRE', lockKey, ttl) " +
        "  redis.call('SET', infoKey, lockInfo, 'EX', ttl) " +
        "  return 1 " +
        "else " +
        "  return 0 " +
        "end";

    /**
     * Attempts to acquire a lock for a specific record
     * @param recordId The ID of the record to lock
     * @param userId The ID of the user requesting the lock
     * @param sessionId The session ID of the user
     * @param serverInstance The WebSocket server instance identifier
     * @return LockResult indicating success/failure and current lock holder
     */
    public LockResult acquireLock(String recordId, String userId, String sessionId, String serverInstance) {
        String lockKey = LOCK_PREFIX + recordId;
        String infoKey = LOCK_INFO_PREFIX + recordId;
        String lockValue = generateLockValue(userId, sessionId, serverInstance);
        
        LockInfo lockInfo = new LockInfo(userId, sessionId, serverInstance, Instant.now());
        String lockInfoJson = serializeLockInfo(lockInfo);
        
        try {
            DefaultRedisScript<Long> script = new DefaultRedisScript<>(ACQUIRE_LOCK_SCRIPT, Long.class);
            Long result = redisTemplate.execute(script, 
                Arrays.asList(lockKey, infoKey), 
                lockValue, DEFAULT_LOCK_TTL_SECONDS, lockInfoJson);
            
            if (result != null && result == 1) {
                logger.info("Lock acquired for record {} by user {} on server {}", recordId, userId, serverInstance);
                
                // Publish lock acquired event
                lockEventPublisher.publishLockAcquired(recordId, lockInfo);
                
                return new LockResult(true, lockInfo, "Lock acquired successfully");
            } else {
                // Lock already exists, get current lock holder info
                LockInfo currentLockInfo = getCurrentLockInfo(recordId);
                logger.warn("Lock acquisition failed for record {} by user {}. Current holder: {}", 
                    recordId, userId, currentLockInfo != null ? currentLockInfo.getUserId() : "unknown");
                
                return new LockResult(false, currentLockInfo, "Record is already locked by another user");
            }
        } catch (Exception e) {
            logger.error("Error acquiring lock for record {}: {}", recordId, e.getMessage(), e);
            return new LockResult(false, null, "Error acquiring lock: " + e.getMessage());
        }
    }

    /**
     * Releases a lock for a specific record
     * @param recordId The ID of the record to unlock
     * @param userId The ID of the user releasing the lock
     * @param sessionId The session ID of the user
     * @param serverInstance The WebSocket server instance identifier
     * @return true if lock was successfully released, false otherwise
     */
    public boolean releaseLock(String recordId, String userId, String sessionId, String serverInstance) {
        String lockKey = LOCK_PREFIX + recordId;
        String infoKey = LOCK_INFO_PREFIX + recordId;
        String lockValue = generateLockValue(userId, sessionId, serverInstance);
        
        try {
            DefaultRedisScript<Long> script = new DefaultRedisScript<>(RELEASE_LOCK_SCRIPT, Long.class);
            Long result = redisTemplate.execute(script, 
                Arrays.asList(lockKey, infoKey), 
                lockValue);
            
            if (result != null && result == 1) {
                logger.info("Lock released for record {} by user {} on server {}", recordId, userId, serverInstance);
                
                // Publish lock released event
                LockInfo lockInfo = new LockInfo(userId, sessionId, serverInstance, Instant.now());
                lockEventPublisher.publishLockReleased(recordId, lockInfo);
                
                return true;
            } else {
                logger.warn("Lock release failed for record {} by user {}. Lock may not exist or belong to different user", 
                    recordId, userId);
                return false;
            }
        } catch (Exception e) {
            logger.error("Error releasing lock for record {}: {}", recordId, e.getMessage(), e);
            return false;
        }
    }

    /**
     * Refreshes an existing lock to extend its TTL
     * @param recordId The ID of the record
     * @param userId The ID of the user
     * @param sessionId The session ID of the user
     * @param serverInstance The WebSocket server instance identifier
     * @return true if lock was successfully refreshed, false otherwise
     */
    public boolean refreshLock(String recordId, String userId, String sessionId, String serverInstance) {
        String lockKey = LOCK_PREFIX + recordId;
        String infoKey = LOCK_INFO_PREFIX + recordId;
        String lockValue = generateLockValue(userId, sessionId, serverInstance);
        
        LockInfo lockInfo = new LockInfo(userId, sessionId, serverInstance, Instant.now());
        String lockInfoJson = serializeLockInfo(lockInfo);
        
        try {
            DefaultRedisScript<Long> script = new DefaultRedisScript<>(REFRESH_LOCK_SCRIPT, Long.class);
            Long result = redisTemplate.execute(script, 
                Arrays.asList(lockKey, infoKey), 
                lockValue, DEFAULT_LOCK_TTL_SECONDS, lockInfoJson);
            
            if (result != null && result == 1) {
                logger.debug("Lock refreshed for record {} by user {} on server {}", recordId, userId, serverInstance);
                return true;
            } else {
                logger.warn("Lock refresh failed for record {} by user {}. Lock may have expired or belong to different user", 
                    recordId, userId);
                return false;
            }
        } catch (Exception e) {
            logger.error("Error refreshing lock for record {}: {}", recordId, e.getMessage(), e);
            return false;
        }
    }

    /**
     * Checks if a record is currently locked
     * @param recordId The ID of the record to check
     * @return LockInfo if record is locked, null otherwise
     */
    public LockInfo getCurrentLockInfo(String recordId) {
        String infoKey = LOCK_INFO_PREFIX + recordId;
        
        try {
            String lockInfoJson = (String) redisTemplate.opsForValue().get(infoKey);
            if (lockInfoJson != null) {
                return deserializeLockInfo(lockInfoJson);
            }
        } catch (Exception e) {
            logger.error("Error getting lock info for record {}: {}", recordId, e.getMessage(), e);
        }
        
        return null;
    }

    /**
     * Forces release of a lock (admin operation)
     * @param recordId The ID of the record to unlock
     * @param adminUserId The ID of the admin user performing the operation
     * @return true if lock was successfully released, false otherwise
     */
    public boolean forceReleaseLock(String recordId, String adminUserId) {
        String lockKey = LOCK_PREFIX + recordId;
        String infoKey = LOCK_INFO_PREFIX + recordId;
        
        try {
            LockInfo currentLockInfo = getCurrentLockInfo(recordId);
            
            Long result = redisTemplate.delete(lockKey, infoKey);
            
            if (result != null && result > 0) {
                logger.warn("Lock force-released for record {} by admin user {}", recordId, adminUserId);
                
                // Publish lock released event
                if (currentLockInfo != null) {
                    lockEventPublisher.publishLockReleased(recordId, currentLockInfo);
                }
                
                return true;
            }
        } catch (Exception e) {
            logger.error("Error force-releasing lock for record {}: {}", recordId, e.getMessage(), e);
        }
        
        return false;
    }

    /**
     * Gets all currently active locks
     * @return Map of record IDs to their lock information
     */
    public Map<String, LockInfo> getAllActiveLocks() {
        Map<String, LockInfo> activeLocks = new HashMap<>();
        
        try {
            Set<String> lockKeys = redisTemplate.keys(LOCK_PREFIX + "*");
            if (lockKeys != null) {
                for (String lockKey : lockKeys) {
                    String recordId = lockKey.substring(LOCK_PREFIX.length());
                    LockInfo lockInfo = getCurrentLockInfo(recordId);
                    if (lockInfo != null) {
                        activeLocks.put(recordId, lockInfo);
                    }
                }
            }
        } catch (Exception e) {
            logger.error("Error getting all active locks: {}", e.getMessage(), e);
        }
        
        return activeLocks;
    }

    /**
     * Cleans up expired locks (maintenance operation)
     * @return Number of locks cleaned up
     */
    public int cleanupExpiredLocks() {
        int cleanedUp = 0;
        
        try {
            Set<String> lockKeys = redisTemplate.keys(LOCK_PREFIX + "*");
            if (lockKeys != null) {
                for (String lockKey : lockKeys) {
                    // Check if key still exists (Redis should auto-expire, but this is a safety check)
                    if (!redisTemplate.hasKey(lockKey)) {
                        String recordId = lockKey.substring(LOCK_PREFIX.length());
                        String infoKey = LOCK_INFO_PREFIX + recordId;
                        redisTemplate.delete(infoKey);
                        cleanedUp++;
                    }
                }
            }
            
            if (cleanedUp > 0) {
                logger.info("Cleaned up {} expired locks", cleanedUp);
            }
        } catch (Exception e) {
            logger.error("Error during lock cleanup: {}", e.getMessage(), e);
        }
        
        return cleanedUp;
    }

    private String generateLockValue(String userId, String sessionId, String serverInstance) {
        return userId + ":" + sessionId + ":" + serverInstance + ":" + System.currentTimeMillis();
    }

    private String serializeLockInfo(LockInfo lockInfo) {
        try {
            return String.format("{\"userId\":\"%s\",\"sessionId\":\"%s\",\"serverInstance\":\"%s\",\"acquiredAt\":\"%s\"}", 
                lockInfo.getUserId(), lockInfo.getSessionId(), lockInfo.getServerInstance(), lockInfo.getAcquiredAt().toString());
        } catch (Exception e) {
            logger.error("Error serializing lock info: {}", e.getMessage(), e);
            return "{}";
        }
    }

    private LockInfo deserializeLockInfo(String json) {
        try {
            // Simple JSON parsing for the specific format we use
            json = json.replace("{", "").replace("}", "").replace("\"", "");
            String[] pairs = json.split(",");
            
            String userId = null, sessionId = null, serverInstance = null;
            Instant acquiredAt = null;
            
            for (String pair : pairs) {
                String[] keyValue = pair.split(":");
                if (keyValue.length >= 2) {
                    String key = keyValue[0].trim();
                    String value = keyValue[1].trim();
                    
                    switch (key) {
                        case "userId":
                            userId = value;
                            break;
                        case "sessionId":
                            sessionId = value;
                            break;
                        case "serverInstance":
                            serverInstance = value;
                            break;
                        case "acquiredAt":
                            acquiredAt = Instant.parse(value);
                            break;
                    }
                }
            }
            
            return new LockInfo(userId, sessionId, serverInstance, acquiredAt);
        } catch (Exception e) {
            logger.error("Error deserializing lock info: {}", e.getMessage(), e);
            return null;
        }
    }

    /**
     * Information about a lock holder
     */
    public static class LockInfo {
        private final String userId;
        private final String sessionId;
        private final String serverInstance;
        private final Instant acquiredAt;

        public LockInfo(String userId, String sessionId, String serverInstance, Instant acquiredAt) {
            this.userId = userId;
            this.sessionId = sessionId;
            this.serverInstance = serverInstance;
            this.acquiredAt = acquiredAt;
        }

        public String getUserId() { return userId; }
        public String getSessionId() { return sessionId; }
        public String getServerInstance() { return serverInstance; }
        public Instant getAcquiredAt() { return acquiredAt; }
    }

    /**
     * Result of a lock operation
     */
    public static class LockResult {
        private final boolean success;
        private final LockInfo lockInfo;
        private final String message;

        public LockResult(boolean success, LockInfo lockInfo, String message) {
            this.success = success;
            this.lockInfo = lockInfo;
            this.message = message;
        }

        public boolean isSuccess() { return success; }
        public LockInfo getLockInfo() { return lockInfo; }
        public String getMessage() { return message; }
    }
}