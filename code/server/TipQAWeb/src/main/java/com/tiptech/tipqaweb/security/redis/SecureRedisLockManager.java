// LINT_TAG SECURITY_REDIS_LOCK_MANAGER_E7D6C5B4A3F2
package com.tiptech.tipqaweb.security.redis;

import com.tiptech.tipqaweb.security.audit.SecurityAuditLogger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.Duration;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

/**
 * Secure Redis-based distributed lock manager for record locking with comprehensive security features
 */
@Component
public class SecureRedisLockManager {
    
    private static final Logger logger = LogManager.getLogger(SecureRedisLockManager.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisEncryptionService encryptionService;
    
    @Autowired
    private SecurityAuditLogger auditLogger;
    
    private static final String LOCK_PREFIX = "secure:lock:";
    private static final String LOCK_INFO_PREFIX = "secure:lockinfo:";
    private static final long DEFAULT_LOCK_TIMEOUT = 300; // 5 minutes
    private static final long MAX_LOCK_TIMEOUT = 3600; // 1 hour
    
    // Lua script for atomic lock acquisition with security checks
    private static final String ACQUIRE_LOCK_SCRIPT = 
        "local lockKey = KEYS[1]\n" +
        "local lockInfoKey = KEYS[2]\n" +
        "local lockValue = ARGV[1]\n" +
        "local lockInfo = ARGV[2]\n" +
        "local timeout = tonumber(ARGV[3])\n" +
        "local currentTime = tonumber(ARGV[4])\n" +
        "\n" +
        "-- Check if lock already exists\n" +
        "local existingLock = redis.call('GET', lockKey)\n" +
        "if existingLock then\n" +
        "    local existingInfo = redis.call('GET', lockInfoKey)\n" +
        "    if existingInfo then\n" +
        "        local lockData = cjson.decode(existingInfo)\n" +
        "        -- Check if lock has expired\n" +
        "        if currentTime < lockData.expiresAt then\n" +
        "            return {0, existingInfo} -- Lock exists and not expired\n" +
        "        end\n" +
        "    end\n" +
        "end\n" +
        "\n" +
        "-- Acquire lock\n" +
        "redis.call('SETEX', lockKey, timeout, lockValue)\n" +
        "redis.call('SETEX', lockInfoKey, timeout, lockInfo)\n" +
        "return {1, lockInfo}";
    
    // Lua script for atomic lock release with ownership verification
    private static final String RELEASE_LOCK_SCRIPT = 
        "local lockKey = KEYS[1]\n" +
        "local lockInfoKey = KEYS[2]\n" +
        "local expectedValue = ARGV[1]\n" +
        "local userId = ARGV[2]\n" +
        "\n" +
        "local existingLock = redis.call('GET', lockKey)\n" +
        "if existingLock == expectedValue then\n" +
        "    local existingInfo = redis.call('GET', lockInfoKey)\n" +
        "    if existingInfo then\n" +
        "        local lockData = cjson.decode(existingInfo)\n" +
        "        -- Verify ownership\n" +
        "        if lockData.userId == userId then\n" +
        "            redis.call('DEL', lockKey, lockInfoKey)\n" +
        "            return 1\n" +
        "        else\n" +
        "            return -1 -- Not owner\n" +
        "        end\n" +
        "    end\n" +
        "    redis.call('DEL', lockKey, lockInfoKey)\n" +
        "    return 1\n" +
        "end\n" +
        "return 0"; -- Lock not found or value mismatch
    
    /**
     * Secure record lock information
     */
    public static class SecureLockInfo {
        private String lockId;
        private String userId;
        private String username;
        private String moduleCode;
        private String recordId;
        private String sessionId;
        private String ipAddress;
        private long createdAt;
        private long expiresAt;
        private Map<String, String> metadata;
        
        // Constructors, getters, and setters
        public SecureLockInfo() {
            this.metadata = new HashMap<>();
        }
        
        public SecureLockInfo(String userId, String username, String moduleCode, String recordId, 
                             String sessionId, String ipAddress, long timeoutSeconds) {
            this();
            this.lockId = UUID.randomUUID().toString();
            this.userId = userId;
            this.username = username;
            this.moduleCode = moduleCode;
            this.recordId = recordId;
            this.sessionId = sessionId;
            this.ipAddress = ipAddress;
            this.createdAt = Instant.now().getEpochSecond();
            this.expiresAt = this.createdAt + timeoutSeconds;
        }
        
        // Getters and setters
        public String getLockId() { return lockId; }
        public void setLockId(String lockId) { this.lockId = lockId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getIpAddress() { return ipAddress; }
        public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
        
        public long getCreatedAt() { return createdAt; }
        public void setCreatedAt(long createdAt) { this.createdAt = createdAt; }
        
        public long getExpiresAt() { return expiresAt; }
        public void setExpiresAt(long expiresAt) { this.expiresAt = expiresAt; }
        
        public Map<String, String> getMetadata() { return metadata; }
        public void setMetadata(Map<String, String> metadata) { this.metadata = metadata; }
    }
    
    /**
     * Attempts to acquire a secure distributed lock
     */
    public SecureLockInfo acquireLock(String moduleCode, String recordId, String userId, 
                                     String username, String sessionId, String ipAddress) {
        return acquireLock(moduleCode, recordId, userId, username, sessionId, ipAddress, DEFAULT_LOCK_TIMEOUT);
    }
    
    /**
     * Attempts to acquire a secure distributed lock with custom timeout
     */
    public SecureLockInfo acquireLock(String moduleCode, String recordId, String userId, 
                                     String username, String sessionId, String ipAddress, long timeoutSeconds) {
        
        if (timeoutSeconds > MAX_LOCK_TIMEOUT) {
            timeoutSeconds = MAX_LOCK_TIMEOUT;
            logger.warn("Lock timeout reduced to maximum allowed: {} seconds", MAX_LOCK_TIMEOUT);
        }
        
        String lockKey = generateLockKey(moduleCode, recordId);
        String lockInfoKey = generateLockInfoKey(moduleCode, recordId);
        
        try {
            SecureLockInfo lockInfo = new SecureLockInfo(userId, username, moduleCode, recordId, 
                                                        sessionId, ipAddress, timeoutSeconds);
            
            String lockValue = lockInfo.getLockId();
            String encryptedLockInfo = encryptionService.encryptObject(lockInfo);
            
            // Execute atomic lock acquisition
            DefaultRedisScript<Object> script = new DefaultRedisScript<>();
            script.setScriptText(ACQUIRE_LOCK_SCRIPT);
            script.setResultType(Object.class);
            
            Object result = redisTemplate.execute(script, 
                java.util.Arrays.asList(lockKey, lockInfoKey),
                lockValue, encryptedLockInfo, String.valueOf(timeoutSeconds), 
                String.valueOf(Instant.now().getEpochSecond()));
            
            if (result instanceof java.util.List) {
                @SuppressWarnings("unchecked")
                java.util.List<Object> resultList = (java.util.List<Object>) result;
                if (resultList.size() >= 2) {
                    Long success = (Long) resultList.get(0);
                    if (success == 1L) {
                        // Lock acquired successfully
                        logger.info("Secure lock acquired for record {}/{} by user {}", 
                                   moduleCode, recordId, username);
                        auditLogger.logLockAcquisition(moduleCode, recordId, userId, username, 
                                                      sessionId, ipAddress, timeoutSeconds);
                        return lockInfo;
                    } else {
                        // Lock already exists
                        String existingLockInfo = (String) resultList.get(1);
                        logger.info("Lock acquisition failed - record {}/{} already locked", 
                                   moduleCode, recordId);
                        auditLogger.logLockAcquisitionFailure(moduleCode, recordId, userId, username, 
                                                             "Record already locked", ipAddress);
                        // Return existing lock info (would need decryption in real implementation)
                        return null;
                    }
                }
            }
            
            logger.error("Unexpected result from lock acquisition script");
            return null;
            
        } catch (Exception e) {
            logger.error("Failed to acquire secure lock for record {}/{}", moduleCode, recordId, e);
            auditLogger.logLockAcquisitionFailure(moduleCode, recordId, userId, username, 
                                                 "System error: " + e.getMessage(), ipAddress);
            throw new RuntimeException("Lock acquisition failed", e);
        }
    }
    
    /**
     * Releases a secure distributed lock
     */
    public boolean releaseLock(String moduleCode, String recordId, String userId, String lockId) {
        String lockKey = generateLockKey(moduleCode, recordId);
        String lockInfoKey = generateLockInfoKey(moduleCode, recordId);
        
        try {
            DefaultRedisScript<Long> script = new DefaultRedisScript<>();
            script.setScriptText(RELEASE_LOCK_SCRIPT);
            script.setResultType(Long.class);
            
            Long result = redisTemplate.execute(script, 
                java.util.Arrays.asList(lockKey, lockInfoKey),
                lockId, userId);
            
            if (result == 1L) {
                logger.info("Secure lock released for record {}/{} by user {}", 
                           moduleCode, recordId, userId);
                auditLogger.logLockRelease(moduleCode, recordId, userId, "success");
                return true;
            } else if (result == -1L) {
                logger.warn("Lock release failed - user {} is not the owner of lock for record {}/{}", 
                           userId, moduleCode, recordId);
                auditLogger.logLockRelease(moduleCode, recordId, userId, "not_owner");
                return false;
            } else {
                logger.warn("Lock release failed - lock not found for record {}/{}", 
                           moduleCode, recordId);
                auditLogger.logLockRelease(moduleCode, recordId, userId, "not_found");
                return false;
            }
            
        } catch (Exception e) {
            logger.error("Failed to release secure lock for record {}/{}", moduleCode, recordId, e);
            auditLogger.logLockRelease(moduleCode, recordId, userId, "error: " + e.getMessage());
            throw new RuntimeException("Lock release failed", e);
        }
    }
    
    /**
     * Gets information about an existing lock
     */
    public SecureLockInfo getLockInfo(String moduleCode, String recordId) {
        String lockInfoKey = generateLockInfoKey(moduleCode, recordId);
        
        try {
            String encryptedLockInfo = (String) redisTemplate.opsForValue().get(lockInfoKey);
            if (encryptedLockInfo != null) {
                String decryptedInfo = encryptionService.decryptToJson(encryptedLockInfo);
                // In real implementation, would deserialize JSON to SecureLockInfo object
                logger.debug("Retrieved lock info for record {}/{}", moduleCode, recordId);
                return null; // Placeholder - would return actual deserialized object
            }
            return null;
        } catch (Exception e) {
            logger.error("Failed to retrieve lock info for record {}/{}", moduleCode, recordId, e);
            return null;
        }
    }
    
    /**
     * Extends the timeout of an existing lock
     */
    public boolean extendLock(String moduleCode, String recordId, String userId, long additionalSeconds) {
        String lockKey = generateLockKey(moduleCode, recordId);
        String lockInfoKey = generateLockInfoKey(moduleCode, recordId);
        
        try {
            // Verify ownership before extending
            SecureLockInfo lockInfo = getLockInfo(moduleCode, recordId);
            if (lockInfo == null || !lockInfo.getUserId().equals(userId)) {
                logger.warn("Lock extension denied - user {} is not the owner of lock for record {}/{}", 
                           userId, moduleCode, recordId);
                return false;
            }
            
            // Extend both keys
            redisTemplate.expire(lockKey, additionalSeconds, TimeUnit.SECONDS);
            redisTemplate.expire(lockInfoKey, additionalSeconds, TimeUnit.SECONDS);
            
            logger.info("Lock extended for record {}/{} by user {} for {} seconds", 
                       moduleCode, recordId, userId, additionalSeconds);
            auditLogger.logLockExtension(moduleCode, recordId, userId, additionalSeconds);
            
            return true;
        } catch (Exception e) {
            logger.error("Failed to extend lock for record {}/{}", moduleCode, recordId, e);
            return false;
        }
    }
    
    private String generateLockKey(String moduleCode, String recordId) {
        return LOCK_PREFIX + moduleCode + ":" + recordId;
    }
    
    private String generateLockInfoKey(String moduleCode, String recordId) {
        return LOCK_INFO_PREFIX + moduleCode + ":" + recordId;
    }
}