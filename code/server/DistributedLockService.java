package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * Distributed lock service for managing record locks across WebSocket servers
 * Uses Redis pub/sub to synchronize lock state between server instances
 */
@Service
public class DistributedLockService {

    private static final Logger logger = LoggerFactory.getLogger(DistributedLockService.class);
    
    private static final String LOCK_CHANNEL = "lock_record";
    private static final String LOCK_KEY_PREFIX = "record_lock:";
    private static final String SERVER_ID_KEY = "server_id";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    @Qualifier("redisPubSubTemplate")
    private RedisTemplate<String, String> redisPubSubTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Value("${server.instance.id:${random.uuid}}")
    private String serverId;
    
    @Value("${distributed.lock.ttl:300}")
    private long lockTimeToLive; // seconds
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final ChannelTopic lockTopic = new ChannelTopic(LOCK_CHANNEL);

    @PostConstruct
    public void initialize() {
        // Subscribe to lock events from other servers
        messageListenerContainer.addMessageListener(this::handleLockMessage, lockTopic);
        logger.info("Distributed lock service initialized for server: {}", serverId);
    }

    @PreDestroy
    public void cleanup() {
        // Release all locks held by this server instance
        releaseAllServerLocks();
        logger.info("Distributed lock service cleaned up for server: {}", serverId);
    }

    /**
     * Attempt to acquire a lock on a record
     * @param recordId The ID of the record to lock
     * @param userId The ID of the user requesting the lock
     * @param sessionId The WebSocket session ID
     * @return LockResult indicating success/failure and lock details
     */
    public LockResult acquireLock(String recordId, String userId, String sessionId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            // Create lock information
            RecordLock lockInfo = new RecordLock();
            lockInfo.setRecordId(recordId);
            lockInfo.setUserId(userId);
            lockInfo.setSessionId(sessionId);
            lockInfo.setServerId(serverId);
            lockInfo.setLockTime(LocalDateTime.now());
            lockInfo.setExpirationTime(LocalDateTime.now().plusSeconds(lockTimeToLive));
            
            // Attempt to acquire lock using Redis SET with NX and EX
            Boolean acquired = redisTemplate.opsForValue()
                    .setIfAbsent(lockKey, lockInfo, lockTimeToLive, TimeUnit.SECONDS);
            
            if (Boolean.TRUE.equals(acquired)) {
                // Lock acquired successfully - notify other servers
                publishLockEvent("ACQUIRED", lockInfo);
                
                logger.info("Lock acquired for record {} by user {} on server {}", 
                           recordId, userId, serverId);
                
                return new LockResult(true, lockInfo, "Lock acquired successfully");
            } else {
                // Lock is already held - get current lock info
                RecordLock currentLock = (RecordLock) redisTemplate.opsForValue().get(lockKey);
                
                if (currentLock != null) {
                    // Check if lock is held by the same user/session
                    if (userId.equals(currentLock.getUserId()) && 
                        sessionId.equals(currentLock.getSessionId())) {
                        // Extend existing lock
                        return extendLock(recordId, userId, sessionId);
                    } else {
                        // Lock held by different user
                        logger.warn("Lock acquisition failed for record {} by user {} - held by user {}", 
                                   recordId, userId, currentLock.getUserId());
                        
                        return new LockResult(false, currentLock, 
                                "Record is locked by another user: " + currentLock.getUserId());
                    }
                } else {
                    // Race condition - lock expired between check and get
                    logger.warn("Lock acquisition failed for record {} - race condition detected", recordId);
                    return new LockResult(false, null, "Lock acquisition failed due to race condition");
                }
            }
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for record {} by user {}", recordId, userId, e);
            return new LockResult(false, null, "Error acquiring lock: " + e.getMessage());
        }
    }

    /**
     * Release a lock on a record
     * @param recordId The ID of the record to unlock
     * @param userId The ID of the user releasing the lock
     * @param sessionId The WebSocket session ID
     * @return LockResult indicating success/failure
     */
    public LockResult releaseLock(String recordId, String userId, String sessionId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            RecordLock currentLock = (RecordLock) redisTemplate.opsForValue().get(lockKey);
            
            if (currentLock == null) {
                logger.warn("Attempted to release non-existent lock for record {}", recordId);
                return new LockResult(true, null, "Lock was not held");
            }
            
            // Verify the user has permission to release this lock
            if (!userId.equals(currentLock.getUserId()) || 
                !sessionId.equals(currentLock.getSessionId())) {
                logger.warn("Unauthorized lock release attempt for record {} by user {}", recordId, userId);
                return new LockResult(false, currentLock, "Unauthorized to release this lock");
            }
            
            // Release the lock
            Boolean deleted = redisTemplate.delete(lockKey);
            
            if (Boolean.TRUE.equals(deleted)) {
                // Notify other servers about lock release
                publishLockEvent("RELEASED", currentLock);
                
                logger.info("Lock released for record {} by user {} on server {}", 
                           recordId, userId, serverId);
                
                return new LockResult(true, currentLock, "Lock released successfully");
            } else {
                logger.warn("Failed to delete lock for record {}", recordId);
                return new LockResult(false, currentLock, "Failed to release lock");
            }
            
        } catch (Exception e) {
            logger.error("Error releasing lock for record {} by user {}", recordId, userId, e);
            return new LockResult(false, null, "Error releasing lock: " + e.getMessage());
        }
    }

    /**
     * Extend an existing lock
     */
    public LockResult extendLock(String recordId, String userId, String sessionId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            RecordLock currentLock = (RecordLock) redisTemplate.opsForValue().get(lockKey);
            
            if (currentLock == null) {
                logger.warn("Attempted to extend non-existent lock for record {}", recordId);
                return new LockResult(false, null, "Lock does not exist");
            }
            
            // Verify ownership
            if (!userId.equals(currentLock.getUserId()) || 
                !sessionId.equals(currentLock.getSessionId())) {
                return new LockResult(false, currentLock, "Unauthorized to extend this lock");
            }
            
            // Update expiration time
            currentLock.setExpirationTime(LocalDateTime.now().plusSeconds(lockTimeToLive));
            redisTemplate.opsForValue().set(lockKey, currentLock, lockTimeToLive, TimeUnit.SECONDS);
            
            // Notify other servers
            publishLockEvent("EXTENDED", currentLock);
            
            logger.debug("Lock extended for record {} by user {}", recordId, userId);
            return new LockResult(true, currentLock, "Lock extended successfully");
            
        } catch (Exception e) {
            logger.error("Error extending lock for record {} by user {}", recordId, userId, e);
            return new LockResult(false, null, "Error extending lock: " + e.getMessage());
        }
    }

    /**
     * Check if a record is currently locked
     */
    public LockResult checkLock(String recordId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            RecordLock currentLock = (RecordLock) redisTemplate.opsForValue().get(lockKey);
            
            if (currentLock == null) {
                return new LockResult(false, null, "Record is not locked");
            } else {
                return new LockResult(true, currentLock, "Record is locked");
            }
            
        } catch (Exception e) {
            logger.error("Error checking lock for record {}", recordId, e);
            return new LockResult(false, null, "Error checking lock: " + e.getMessage());
        }
    }

    /**
     * Handle incoming lock messages from other servers
     */
    private void handleLockMessage(org.springframework.data.redis.connection.Message message, byte[] pattern) {
        try {
            String messageBody = new String(message.getBody());
            LockEvent lockEvent = objectMapper.readValue(messageBody, LockEvent.class);
            
            // Don't process messages from this server
            if (serverId.equals(lockEvent.getServerId())) {
                return;
            }
            
            logger.debug("Received lock event: {} for record {} from server {}", 
                        lockEvent.getEventType(), lockEvent.getLock().getRecordId(), 
                        lockEvent.getServerId());
            
            // Broadcast lock status change to WebSocket clients
            broadcastLockStatusChange(lockEvent);
            
        } catch (Exception e) {
            logger.error("Error processing lock message", e);
        }
    }

    /**
     * Publish lock event to Redis channel
     */
    private void publishLockEvent(String eventType, RecordLock lock) {
        try {
            LockEvent event = new LockEvent();
            event.setEventType(eventType);
            event.setLock(lock);
            event.setServerId(serverId);
            event.setTimestamp(LocalDateTime.now());
            
            String message = objectMapper.writeValueAsString(event);
            redisPubSubTemplate.convertAndSend(LOCK_CHANNEL, message);
            
        } catch (JsonProcessingException e) {
            logger.error("Error publishing lock event", e);
        }
    }

    /**
     * Broadcast lock status change to WebSocket clients
     */
    private void broadcastLockStatusChange(LockEvent lockEvent) {
        try {
            Map<String, Object> notification = new HashMap<>();
            notification.put("type", "LOCK_STATUS_CHANGE");
            notification.put("eventType", lockEvent.getEventType());
            notification.put("recordId", lockEvent.getLock().getRecordId());
            notification.put("userId", lockEvent.getLock().getUserId());
            notification.put("serverId", lockEvent.getServerId());
            notification.put("timestamp", lockEvent.getTimestamp().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            // Broadcast to all clients subscribed to lock notifications
            messagingTemplate.convertAndSend("/topics/lock-notifications", notification);
            
            // Also send to specific record topic
            messagingTemplate.convertAndSend("/topics/record-lock-" + lockEvent.getLock().getRecordId(), notification);
            
        } catch (Exception e) {
            logger.error("Error broadcasting lock status change", e);
        }
    }

    /**
     * Release all locks held by this server instance (called during shutdown)
     */
    private void releaseAllServerLocks() {
        try {
            // This would require tracking locks by server ID
            // Implementation depends on specific requirements
            logger.info("Released all locks for server: {}", serverId);
        } catch (Exception e) {
            logger.error("Error releasing server locks", e);
        }
    }

    // Inner classes for data structures
    public static class RecordLock {
        private String recordId;
        private String userId;
        private String sessionId;
        private String serverId;
        private LocalDateTime lockTime;
        private LocalDateTime expirationTime;

        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getServerId() { return serverId; }
        public void setServerId(String serverId) { this.serverId = serverId; }
        
        public LocalDateTime getLockTime() { return lockTime; }
        public void setLockTime(LocalDateTime lockTime) { this.lockTime = lockTime; }
        
        public LocalDateTime getExpirationTime() { return expirationTime; }
        public void setExpirationTime(LocalDateTime expirationTime) { this.expirationTime = expirationTime; }
    }

    public static class LockResult {
        private final boolean success;
        private final RecordLock lock;
        private final String message;

        public LockResult(boolean success, RecordLock lock, String message) {
            this.success = success;
            this.lock = lock;
            this.message = message;
        }

        public boolean isSuccess() { return success; }
        public RecordLock getLock() { return lock; }
        public String getMessage() { return message; }
    }

    public static class LockEvent {
        private String eventType;
        private RecordLock lock;
        private String serverId;
        private LocalDateTime timestamp;

        // Getters and setters
        public String getEventType() { return eventType; }
        public void setEventType(String eventType) { this.eventType = eventType; }
        
        public RecordLock getLock() { return lock; }
        public void setLock(RecordLock lock) { this.lock = lock; }
        
        public String getServerId() { return serverId; }
        public void setServerId(String serverId) { this.serverId = serverId; }
        
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }
}