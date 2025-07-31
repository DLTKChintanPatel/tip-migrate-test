package com.tiptech.tipqaweb.redis;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

/**
 * Record Lock Service for TIP QA System
 * 
 * Manages real-time record locking synchronization across multiple WebSocket servers
 * using Redis pub/sub messaging. This service prevents concurrent user editing conflicts
 * by broadcasting lock/unlock events to all connected clients.
 * 
 * Key Features:
 * - Distributed record locking with Redis
 * - Real-time notifications via WebSocket
 * - Lock expiration and cleanup
 * - User session tracking
 * - Conflict resolution
 */
@Service
public class RecordLockService {
    
    private static final Logger logger = LogManager.getLogger(RecordLockService.class);
    
    @Autowired
    private StringRedisTemplate redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Redis key prefixes
    private static final String LOCK_KEY_PREFIX = "tip:lock:";
    private static final String USER_SESSION_PREFIX = "tip:session:";
    private static final String LOCK_METADATA_PREFIX = "tip:lock:meta:";
    
    // Lock expiration time (default 30 minutes)
    private static final long LOCK_EXPIRATION_SECONDS = 1800;
    
    // In-memory cache for active locks (for performance)
    private final Map<String, LockInfo> activeLocks = new ConcurrentHashMap<>();
    
    /**
     * Lock Information Data Transfer Object
     */
    public static class LockInfo {
        private String recordId;
        private String recordType;
        private String userId;
        private String userName;
        private String sessionId;
        private LocalDateTime lockTime;
        private LocalDateTime lastActivity;
        private String phase; // e.g., "Identification", "Discrepancy", "Disposition"
        
        // Constructors
        public LockInfo() {}
        
        public LockInfo(String recordId, String recordType, String userId, 
                       String userName, String sessionId, String phase) {
            this.recordId = recordId;
            this.recordType = recordType;
            this.userId = userId;
            this.userName = userName;
            this.sessionId = sessionId;
            this.phase = phase;
            this.lockTime = LocalDateTime.now();
            this.lastActivity = LocalDateTime.now();
        }
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getUserName() { return userName; }
        public void setUserName(String userName) { this.userName = userName; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public LocalDateTime getLockTime() { return lockTime; }
        public void setLockTime(LocalDateTime lockTime) { this.lockTime = lockTime; }
        
        public LocalDateTime getLastActivity() { return lastActivity; }
        public void setLastActivity(LocalDateTime lastActivity) { this.lastActivity = lastActivity; }
        
        public String getPhase() { return phase; }
        public void setPhase(String phase) { this.phase = phase; }
        
        public void updateActivity() {
            this.lastActivity = LocalDateTime.now();
        }
    }
    
    /**
     * Lock Event for pub/sub messaging
     */
    public static class LockEvent {
        private String action; // "LOCK", "UNLOCK", "REFRESH", "CONFLICT"
        private LockInfo lockInfo;
        private String message;
        private LocalDateTime timestamp;
        
        public LockEvent() {}
        
        public LockEvent(String action, LockInfo lockInfo, String message) {
            this.action = action;
            this.lockInfo = lockInfo;
            this.message = message;
            this.timestamp = LocalDateTime.now();
        }
        
        // Getters and setters
        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        
        public LockInfo getLockInfo() { return lockInfo; }
        public void setLockInfo(LockInfo lockInfo) { this.lockInfo = lockInfo; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }
    
    @PostConstruct
    public void init() {
        logger.info("Initializing Record Lock Service with Redis pub/sub");
        
        // Subscribe to lock record channel
        ChannelTopic lockTopic = new ChannelTopic(RedisWebSocketConfig.LOCK_RECORD_CHANNEL);
        messageListenerContainer.addMessageListener(this::handleLockMessage, lockTopic);
        
        logger.info("Record Lock Service initialized successfully");
    }
    
    @PreDestroy
    public void cleanup() {
        logger.info("Cleaning up Record Lock Service");
        activeLocks.clear();
    }
    
    /**
     * Attempt to acquire a lock on a record
     */
    public synchronized LockResult acquireLock(String recordId, String recordType, 
                                             String userId, String userName, 
                                             String sessionId, String phase) {
        logger.debug("Attempting to acquire lock - Record: {}, User: {}, Session: {}", 
                    recordId, userId, sessionId);
        
        String lockKey = LOCK_KEY_PREFIX + recordType + ":" + recordId;
        
        try {
            // Check if record is already locked
            String existingLockJson = redisTemplate.opsForValue().get(lockKey);
            
            if (existingLockJson != null) {
                LockInfo existingLock = objectMapper.readValue(existingLockJson, LockInfo.class);
                
                // Check if it's the same user/session
                if (existingLock.getUserId().equals(userId) && 
                    existingLock.getSessionId().equals(sessionId)) {
                    // Refresh the lock
                    existingLock.updateActivity();
                    return refreshLock(existingLock);
                } else {
                    // Lock conflict
                    return LockResult.conflict(existingLock);
                }
            }
            
            // Acquire new lock
            LockInfo newLock = new LockInfo(recordId, recordType, userId, userName, sessionId, phase);
            String lockJson = objectMapper.writeValueAsString(newLock);
            
            // Set lock with expiration
            redisTemplate.opsForValue().set(lockKey, lockJson, LOCK_EXPIRATION_SECONDS, TimeUnit.SECONDS);
            
            // Cache locally
            activeLocks.put(lockKey, newLock);
            
            // Publish lock event
            publishLockEvent(new LockEvent("LOCK", newLock, "Record locked successfully"));
            
            logger.info("Lock acquired successfully - Record: {}, User: {}", recordId, userName);
            return LockResult.success(newLock);
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for record {}: {}", recordId, e.getMessage(), e);
            return LockResult.error("Failed to acquire lock: " + e.getMessage());
        }
    }
    
    /**
     * Release a lock on a record
     */
    public synchronized LockResult releaseLock(String recordId, String recordType, 
                                             String userId, String sessionId) {
        logger.debug("Attempting to release lock - Record: {}, User: {}, Session: {}", 
                    recordId, userId, sessionId);
        
        String lockKey = LOCK_KEY_PREFIX + recordType + ":" + recordId;
        
        try {
            String existingLockJson = redisTemplate.opsForValue().get(lockKey);
            
            if (existingLockJson == null) {
                return LockResult.error("No lock found for record: " + recordId);
            }
            
            LockInfo existingLock = objectMapper.readValue(existingLockJson, LockInfo.class);
            
            // Verify ownership
            if (!existingLock.getUserId().equals(userId) || 
                !existingLock.getSessionId().equals(sessionId)) {
                return LockResult.error("Cannot release lock - not owned by this user/session");
            }
            
            // Remove lock
            redisTemplate.delete(lockKey);
            activeLocks.remove(lockKey);
            
            // Publish unlock event
            publishLockEvent(new LockEvent("UNLOCK", existingLock, "Record unlocked successfully"));
            
            logger.info("Lock released successfully - Record: {}, User: {}", recordId, existingLock.getUserName());
            return LockResult.success(existingLock);
            
        } catch (Exception e) {
            logger.error("Error releasing lock for record {}: {}", recordId, e.getMessage(), e);
            return LockResult.error("Failed to release lock: " + e.getMessage());
        }
    }
    
    /**
     * Refresh an existing lock
     */
    private LockResult refreshLock(LockInfo lockInfo) {
        String lockKey = LOCK_KEY_PREFIX + lockInfo.getRecordType() + ":" + lockInfo.getRecordId();
        
        try {
            String lockJson = objectMapper.writeValueAsString(lockInfo);
            redisTemplate.opsForValue().set(lockKey, lockJson, LOCK_EXPIRATION_SECONDS, TimeUnit.SECONDS);
            
            // Update local cache
            activeLocks.put(lockKey, lockInfo);
            
            // Publish refresh event
            publishLockEvent(new LockEvent("REFRESH", lockInfo, "Lock refreshed"));
            
            return LockResult.success(lockInfo);
            
        } catch (Exception e) {
            logger.error("Error refreshing lock: {}", e.getMessage(), e);
            return LockResult.error("Failed to refresh lock: " + e.getMessage());
        }
    }
    
    /**
     * Check if a record is locked
     */
    public LockInfo checkLock(String recordId, String recordType) {
        String lockKey = LOCK_KEY_PREFIX + recordType + ":" + recordId;
        
        try {
            String lockJson = redisTemplate.opsForValue().get(lockKey);
            if (lockJson != null) {
                return objectMapper.readValue(lockJson, LockInfo.class);
            }
        } catch (Exception e) {
            logger.error("Error checking lock for record {}: {}", recordId, e.getMessage(), e);
        }
        
        return null;
    }
    
    /**
     * Publish lock event to Redis channel
     */
    private void publishLockEvent(LockEvent event) {
        try {
            String eventJson = objectMapper.writeValueAsString(event);
            redisTemplate.convertAndSend(RedisWebSocketConfig.LOCK_RECORD_CHANNEL, eventJson);
            logger.debug("Published lock event: {} for record: {}", event.getAction(), event.getLockInfo().getRecordId());
        } catch (JsonProcessingException e) {
            logger.error("Error publishing lock event: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Handle incoming lock messages from Redis
     */
    private void handleLockMessage(org.springframework.data.redis.connection.Message message, byte[] pattern) {
        try {
            String messageBody = new String(message.getBody());
            LockEvent event = objectMapper.readValue(messageBody, LockEvent.class);
            
            logger.debug("Received lock event: {} for record: {}", event.getAction(), event.getLockInfo().getRecordId());
            
            // Forward to WebSocket clients
            String topic = RedisWebSocketConfig.LOCK_RECORD_TOPIC_PREFIX + "/" + event.getLockInfo().getRecordType();
            messagingTemplate.convertAndSend(topic, event);
            
            // Also send to user-specific topic for targeted notifications
            String userTopic = RedisWebSocketConfig.USER_NOTIFICATION_TOPIC_PREFIX + "/" + event.getLockInfo().getUserId();
            messagingTemplate.convertAndSend(userTopic, event);
            
        } catch (Exception e) {
            logger.error("Error handling lock message: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Lock Result wrapper class
     */
    public static class LockResult {
        private boolean success;
        private String message;
        private LockInfo lockInfo;
        private boolean conflict;
        
        private LockResult(boolean success, String message, LockInfo lockInfo, boolean conflict) {
            this.success = success;
            this.message = message;
            this.lockInfo = lockInfo;
            this.conflict = conflict;
        }
        
        public static LockResult success(LockInfo lockInfo) {
            return new LockResult(true, "Success", lockInfo, false);
        }
        
        public static LockResult conflict(LockInfo existingLock) {
            return new LockResult(false, "Record is locked by another user", existingLock, true);
        }
        
        public static LockResult error(String message) {
            return new LockResult(false, message, null, false);
        }
        
        // Getters
        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public LockInfo getLockInfo() { return lockInfo; }
        public boolean isConflict() { return conflict; }
    }
}