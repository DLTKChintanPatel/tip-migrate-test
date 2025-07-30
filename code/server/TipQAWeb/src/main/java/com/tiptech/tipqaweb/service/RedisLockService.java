// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Redis Lock Service
 * Provides high-level API for managing distributed locks using Redis
 */
package com.tiptech.tipqaweb.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.net.InetAddress;
import java.time.Duration;
import java.util.UUID;

@Service
public class RedisLockService {

    private static final String LOCK_KEY_PREFIX = "record_lock:";
    private static final long DEFAULT_LOCK_TIMEOUT_SECONDS = 300; // 5 minutes

    @Autowired
    private RedisTemplate<String, String> stringRedisTemplate;

    @Autowired
    private LockRecordMessageService lockRecordMessageService;

    @Value("${server.port:8080}")
    private String serverPort;

    private final String serverId;

    public RedisLockService() {
        try {
            String hostName = InetAddress.getLocalHost().getHostName();
            this.serverId = hostName + "-" + UUID.randomUUID().toString().substring(0, 8);
        } catch (Exception e) {
            this.serverId = "server-" + UUID.randomUUID().toString().substring(0, 8);
        }
    }

    /**
     * Attempts to acquire a distributed lock for a record
     * @param recordId The ID of the record to lock
     * @param userId The ID of the user requesting the lock
     * @return true if lock was acquired, false otherwise
     */
    public boolean acquireLock(String recordId, String userId) {
        return acquireLock(recordId, userId, DEFAULT_LOCK_TIMEOUT_SECONDS);
    }

    /**
     * Attempts to acquire a distributed lock for a record with custom timeout
     * @param recordId The ID of the record to lock
     * @param userId The ID of the user requesting the lock
     * @param timeoutSeconds Lock timeout in seconds
     * @return true if lock was acquired, false otherwise
     */
    public boolean acquireLock(String recordId, String userId, long timeoutSeconds) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        String lockValue = createLockValue(userId);

        try {
            // Try to set the lock with expiration
            Boolean success = stringRedisTemplate.opsForValue()
                .setIfAbsent(lockKey, lockValue, Duration.ofSeconds(timeoutSeconds));

            if (Boolean.TRUE.equals(success)) {
                // Lock acquired, publish message to notify other servers
                lockRecordMessageService.publishLockMessage(recordId, userId, serverId);
                return true;
            }

            return false;
        } catch (Exception e) {
            System.err.println("Error acquiring lock for record " + recordId + ": " + e.getMessage());
            return false;
        }
    }

    /**
     * Releases a distributed lock for a record
     * @param recordId The ID of the record to unlock
     * @param userId The ID of the user releasing the lock
     * @return true if lock was released, false otherwise
     */
    public boolean releaseLock(String recordId, String userId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        String expectedLockValue = createLockValue(userId);

        try {
            // Check if the current user owns the lock
            String currentLockValue = stringRedisTemplate.opsForValue().get(lockKey);
            
            if (expectedLockValue.equals(currentLockValue)) {
                // Delete the lock
                Boolean deleted = stringRedisTemplate.delete(lockKey);
                
                if (Boolean.TRUE.equals(deleted)) {
                    // Lock released, publish message to notify other servers
                    lockRecordMessageService.publishUnlockMessage(recordId, userId, serverId);
                    return true;
                }
            }

            return false;
        } catch (Exception e) {
            System.err.println("Error releasing lock for record " + recordId + ": " + e.getMessage());
            return false;
        }
    }

    /**
     * Checks if a record is currently locked
     * @param recordId The ID of the record to check
     * @return true if record is locked, false otherwise
     */
    public boolean isLocked(String recordId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            return Boolean.TRUE.equals(stringRedisTemplate.hasKey(lockKey));
        } catch (Exception e) {
            System.err.println("Error checking lock status for record " + recordId + ": " + e.getMessage());
            return false;
        }
    }

    /**
     * Gets the current lock holder for a record
     * @param recordId The ID of the record to check
     * @return Lock information or null if not locked
     */
    public LockInfo getLockHolder(String recordId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            String lockValue = stringRedisTemplate.opsForValue().get(lockKey);
            if (lockValue != null) {
                return parseLockValue(lockValue, recordId);
            }
            return null;
        } catch (Exception e) {
            System.err.println("Error getting lock holder for record " + recordId + ": " + e.getMessage());
            return null;
        }
    }

    /**
     * Extends the timeout of an existing lock
     * @param recordId The ID of the record
     * @param userId The ID of the user who owns the lock
     * @param additionalSeconds Additional seconds to extend the lock
     * @return true if lock was extended, false otherwise
     */
    public boolean extendLock(String recordId, String userId, long additionalSeconds) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        String expectedLockValue = createLockValue(userId);

        try {
            String currentLockValue = stringRedisTemplate.opsForValue().get(lockKey);
            
            if (expectedLockValue.equals(currentLockValue)) {
                // Lock belongs to this user, extend it
                Boolean extended = stringRedisTemplate.expire(lockKey, Duration.ofSeconds(additionalSeconds));
                return Boolean.TRUE.equals(extended);
            }

            return false;
        } catch (Exception e) {
            System.err.println("Error extending lock for record " + recordId + ": " + e.getMessage());
            return false;
        }
    }

    /**
     * Forces unlock of a record (admin operation)
     * @param recordId The ID of the record to force unlock
     * @return true if lock was removed, false otherwise
     */
    public boolean forceUnlock(String recordId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            // Get current lock info for notification
            String lockValue = stringRedisTemplate.opsForValue().get(lockKey);
            LockInfo lockInfo = lockValue != null ? parseLockValue(lockValue, recordId) : null;
            
            Boolean deleted = stringRedisTemplate.delete(lockKey);
            
            if (Boolean.TRUE.equals(deleted) && lockInfo != null) {
                // Notify other servers about the forced unlock
                lockRecordMessageService.publishUnlockMessage(recordId, lockInfo.getUserId(), serverId);
                return true;
            }
            
            return Boolean.TRUE.equals(deleted);
        } catch (Exception e) {
            System.err.println("Error force unlocking record " + recordId + ": " + e.getMessage());
            return false;
        }
    }

    public String getServerId() {
        return serverId;
    }

    private String createLockValue(String userId) {
        return userId + ":" + serverId + ":" + System.currentTimeMillis();
    }

    private LockInfo parseLockValue(String lockValue, String recordId) {
        String[] parts = lockValue.split(":");
        if (parts.length >= 3) {
            String userId = parts[0];
            String serverId = parts[1];
            long timestamp = Long.parseLong(parts[2]);
            return new LockInfo(recordId, userId, timestamp, serverId);
        }
        return null;
    }

    public static class LockInfo {
        private final String recordId;
        private final String userId;
        private final long timestamp;
        private final String serverId;

        public LockInfo(String recordId, String userId, long timestamp, String serverId) {
            this.recordId = recordId;
            this.userId = userId;
            this.timestamp = timestamp;
            this.serverId = serverId;
        }

        public String getRecordId() { return recordId; }
        public String getUserId() { return userId; }
        public long getTimestamp() { return timestamp; }
        public String getServerId() { return serverId; }
    }
}