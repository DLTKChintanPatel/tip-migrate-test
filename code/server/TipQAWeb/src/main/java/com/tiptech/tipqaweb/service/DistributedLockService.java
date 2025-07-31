package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

@Service("DistributedLockService")
public class DistributedLockService {

    private static final Logger logger = LogManager.getLogger(DistributedLockService.class);
    private static final String LOCK_PREFIX = "record_lock:";
    private static final String NOTIFICATION_CHANNEL = "lock_record";
    private static final long DEFAULT_LOCK_TIMEOUT_MINUTES = 30;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private ChannelTopic lockRecordTopic;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    private final Map<String, LockInfo> localLocks = new ConcurrentHashMap<>();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public static class LockInfo {
        private final String lockKey;
        private final String loginId;
        private final String sessionId;
        private final long lockTime;
        private final String moduleCode;
        private final Long recordId;
        private final String businessUnit;

        public LockInfo(String lockKey, String loginId, String sessionId, String moduleCode, Long recordId, String businessUnit) {
            this.lockKey = lockKey;
            this.loginId = loginId;
            this.sessionId = sessionId;
            this.lockTime = System.currentTimeMillis();
            this.moduleCode = moduleCode;
            this.recordId = recordId;
            this.businessUnit = businessUnit;
        }

        public String getLockKey() { return lockKey; }
        public String getLoginId() { return loginId; }
        public String getSessionId() { return sessionId; }
        public long getLockTime() { return lockTime; }
        public String getModuleCode() { return moduleCode; }
        public Long getRecordId() { return recordId; }
        public String getBusinessUnit() { return businessUnit; }

        public boolean isExpired() {
            return System.currentTimeMillis() - lockTime > TimeUnit.MINUTES.toMillis(DEFAULT_LOCK_TIMEOUT_MINUTES);
        }
    }

    public static class LockMessage {
        private String action;
        private String lockKey;
        private String loginId;
        private String sessionId;
        private String moduleCode;
        private Long recordId;
        private String businessUnit;
        private long timestamp;

        public LockMessage() {}

        public LockMessage(String action, String lockKey, String loginId, String sessionId, String moduleCode, Long recordId, String businessUnit) {
            this.action = action;
            this.lockKey = lockKey;
            this.loginId = loginId;
            this.sessionId = sessionId;
            this.moduleCode = moduleCode;
            this.recordId = recordId;
            this.businessUnit = businessUnit;
            this.timestamp = System.currentTimeMillis();
        }

        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        public String getLockKey() { return lockKey; }
        public void setLockKey(String lockKey) { this.lockKey = lockKey; }
        public String getLoginId() { return loginId; }
        public void setLoginId(String loginId) { this.loginId = loginId; }
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        public Long getRecordId() { return recordId; }
        public void setRecordId(Long recordId) { this.recordId = recordId; }
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public boolean acquireDistributedLock(Long recordId, String moduleCode, String loginId, String sessionId, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        
        try {
            String distributedLockKey = LOCK_PREFIX + lockKey;
            LockInfo lockInfo = new LockInfo(lockKey, loginId, sessionId, moduleCode, recordId, businessUnit);
            
            Boolean lockAcquired = redisTemplate.opsForValue().setIfAbsent(
                distributedLockKey, 
                lockInfo, 
                Duration.ofMinutes(DEFAULT_LOCK_TIMEOUT_MINUTES)
            );

            if (Boolean.TRUE.equals(lockAcquired)) {
                localLocks.put(lockKey, lockInfo);
                
                LockMessage message = new LockMessage("LOCK_ACQUIRED", lockKey, loginId, sessionId, moduleCode, recordId, businessUnit);
                publishLockMessage(message);
                
                logger.info("Distributed lock acquired for key: {} by user: {} session: {}", lockKey, loginId, sessionId);
                return true;
            } else {
                Object existingLock = redisTemplate.opsForValue().get(distributedLockKey);
                if (existingLock instanceof LockInfo) {
                    LockInfo existing = (LockInfo) existingLock;
                    if (existing.getLoginId().equals(loginId) && existing.getSessionId().equals(sessionId)) {
                        logger.info("Lock already held by same user and session: {}", lockKey);
                        return true;
                    }
                }
                logger.warn("Failed to acquire distributed lock for key: {} - already locked", lockKey);
                return false;
            }
        } catch (Exception e) {
            logger.error("Error acquiring distributed lock for key: {}", lockKey, e);
            return false;
        }
    }

    public boolean releaseDistributedLock(Long recordId, String moduleCode, String loginId, String sessionId, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        
        try {
            String distributedLockKey = LOCK_PREFIX + lockKey;
            Object existingLock = redisTemplate.opsForValue().get(distributedLockKey);
            
            if (existingLock instanceof LockInfo) {
                LockInfo existing = (LockInfo) existingLock;
                if (existing.getLoginId().equals(loginId) && existing.getSessionId().equals(sessionId)) {
                    redisTemplate.delete(distributedLockKey);
                    localLocks.remove(lockKey);
                    
                    LockMessage message = new LockMessage("LOCK_RELEASED", lockKey, loginId, sessionId, moduleCode, recordId, businessUnit);
                    publishLockMessage(message);
                    
                    logger.info("Distributed lock released for key: {} by user: {} session: {}", lockKey, loginId, sessionId);
                    return true;
                }
            }
            
            logger.warn("Cannot release lock {} - not owned by user: {} session: {}", lockKey, loginId, sessionId);
            return false;
        } catch (Exception e) {
            logger.error("Error releasing distributed lock for key: {}", lockKey, e);
            return false;
        }
    }

    public LockInfo getLockStatus(Long recordId, String moduleCode, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        String distributedLockKey = LOCK_PREFIX + lockKey;
        
        try {
            Object lockObj = redisTemplate.opsForValue().get(distributedLockKey);
            if (lockObj instanceof LockInfo) {
                return (LockInfo) lockObj;
            }
        } catch (Exception e) {
            logger.error("Error getting lock status for key: {}", lockKey, e);
        }
        
        return null;
    }

    public void cleanupExpiredLocks() {
        try {
            localLocks.entrySet().removeIf(entry -> {
                LockInfo lockInfo = entry.getValue();
                if (lockInfo.isExpired()) {
                    String distributedLockKey = LOCK_PREFIX + lockInfo.getLockKey();
                    redisTemplate.delete(distributedLockKey);
                    
                    LockMessage message = new LockMessage("LOCK_EXPIRED", lockInfo.getLockKey(), 
                        lockInfo.getLoginId(), lockInfo.getSessionId(), lockInfo.getModuleCode(), 
                        lockInfo.getRecordId(), lockInfo.getBusinessUnit());
                    publishLockMessage(message);
                    
                    logger.info("Expired lock cleaned up: {}", lockInfo.getLockKey());
                    return true;
                }
                return false;
            });
        } catch (Exception e) {
            logger.error("Error during expired lock cleanup", e);
        }
    }

    public void receiveMessage(String message) {
        try {
            LockMessage lockMessage = objectMapper.readValue(message, LockMessage.class);
            handleDistributedLockMessage(lockMessage);
        } catch (Exception e) {
            logger.error("Error processing lock message: {}", message, e);
        }
    }

    private void handleDistributedLockMessage(LockMessage message) {
        String topicName = message.getModuleCode() + message.getRecordId() + message.getBusinessUnit();
        
        switch (message.getAction()) {
            case "LOCK_ACQUIRED":
                RecordLockStatusDTO lockStatus = new RecordLockStatusDTO(
                    message.getRecordId(), 
                    message.getModuleCode(), 
                    message.getLoginId(), 
                    new java.util.Date(message.getTimestamp()), 
                    message.getBusinessUnit(), 
                    true
                );
                messagingTemplate.convertAndSend("/topics/" + topicName, lockStatus);
                logger.debug("Notified clients about lock acquisition: {}", message.getLockKey());
                break;
                
            case "LOCK_RELEASED":
                RecordLockStatusDTO releaseStatus = new RecordLockStatusDTO(
                    message.getRecordId(), 
                    message.getModuleCode(), 
                    message.getLoginId(), 
                    new java.util.Date(message.getTimestamp()), 
                    message.getBusinessUnit(), 
                    false
                );
                messagingTemplate.convertAndSend("/topics/" + topicName, releaseStatus);
                logger.debug("Notified clients about lock release: {}", message.getLockKey());
                break;
                
            case "LOCK_EXPIRED":
                messagingTemplate.convertAndSend("/topics/" + topicName, "LOCK_EXPIRED:" + message.getLockKey());
                logger.debug("Notified clients about lock expiration: {}", message.getLockKey());
                break;
        }
    }

    private void publishLockMessage(LockMessage message) {
        try {
            String messageJson = objectMapper.writeValueAsString(message);
            redisTemplate.convertAndSend(NOTIFICATION_CHANNEL, messageJson);
        } catch (Exception e) {
            logger.error("Error publishing lock message", e);
        }
    }

    private String generateLockKey(Long recordId, String moduleCode, String businessUnit) {
        return String.format("%s:%d:%s", moduleCode, recordId, businessUnit);
    }
}