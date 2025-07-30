package com.tiptech.tipqaservices.redis;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;

/**
 * Redis-based Lock Record Service for cross-server synchronization
 * 
 * This service provides:
 * - Pub/Sub operations on the lock_record channel
 * - Record locking/unlocking coordination across multiple WebSocket servers
 * - Lock state persistence with TTL (Time To Live)
 * - Conflict detection and resolution
 */
@Service
public class LockRecordRedisService {

    private static final Logger logger = LoggerFactory.getLogger(LockRecordRedisService.class);
    
    // Channel name for record lock synchronization
    public static final String LOCK_RECORD_CHANNEL = "lock_record";
    
    // Lock prefix in Redis for organized key structure
    private static final String LOCK_KEY_PREFIX = "record_lock:";
    
    // Default TTL for locks (30 minutes)
    private static final long DEFAULT_LOCK_TTL_SECONDS = 1800;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private RedisTemplate<String, String> stringRedisTemplate;

    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;

    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Local cache of active lock listeners for performance
    private final ConcurrentHashMap<String, LockRecordListener> lockListeners = new ConcurrentHashMap<>();

    @PostConstruct
    public void initialize() {
        logger.info("Initializing Redis Lock Record Service on channel: {}", LOCK_RECORD_CHANNEL);
        
        // Set up the channel topic for pub/sub
        ChannelTopic topic = new ChannelTopic(LOCK_RECORD_CHANNEL);
        
        // Subscribe to lock record events
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                String channel = new String(message.getChannel());
                String messageBody = new String(message.getBody());
                
                logger.debug("Received lock record message on channel {}: {}", channel, messageBody);
                handleLockRecordMessage(messageBody);
                
            } catch (Exception e) {
                logger.error("Error processing lock record message", e);
            }
        }, topic);
        
        logger.info("Redis Lock Record Service initialized successfully");
    }

    /**
     * Acquires a lock on a record and publishes the lock event
     */
    public boolean acquireLock(String recordId, String userId, String sessionId, String serverInstance) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            // Create lock record data
            LockRecordData lockData = new LockRecordData(
                recordId, userId, sessionId, serverInstance, 
                LockAction.ACQUIRE, LocalDateTime.now()
            );
            
            // Attempt to set lock with TTL (NX = set if not exists)
            Boolean lockAcquired = redisTemplate.opsForValue().setIfAbsent(
                lockKey, lockData, DEFAULT_LOCK_TTL_SECONDS, TimeUnit.SECONDS
            );
            
            if (Boolean.TRUE.equals(lockAcquired)) {
                // Successfully acquired lock, publish the event
                publishLockEvent(lockData);
                logger.info("Lock acquired for record {} by user {} from session {} on server {}", 
                    recordId, userId, sessionId, serverInstance);
                return true;
            } else {
                // Lock already exists, check who owns it
                LockRecordData existingLock = (LockRecordData) redisTemplate.opsForValue().get(lockKey);
                if (existingLock != null) {
                    logger.warn("Lock acquisition failed for record {}. Currently locked by user {} from session {} on server {}", 
                        recordId, existingLock.getUserId(), existingLock.getSessionId(), existingLock.getServerInstance());
                }
                return false;
            }
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for record " + recordId, e);
            return false;
        }
    }

    /**
     * Releases a lock on a record and publishes the unlock event
     */
    public boolean releaseLock(String recordId, String userId, String sessionId, String serverInstance) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            // Get current lock to verify ownership
            LockRecordData currentLock = (LockRecordData) redisTemplate.opsForValue().get(lockKey);
            
            if (currentLock == null) {
                logger.warn("Attempted to release non-existent lock for record {}", recordId);
                return false;
            }
            
            // Verify lock ownership
            if (!currentLock.getUserId().equals(userId) || !currentLock.getSessionId().equals(sessionId)) {
                logger.warn("Lock release denied for record {}. Lock owned by user {} from session {}, but release requested by user {} from session {}", 
                    recordId, currentLock.getUserId(), currentLock.getSessionId(), userId, sessionId);
                return false;
            }
            
            // Delete the lock
            Boolean deleted = redisTemplate.delete(lockKey);
            
            if (Boolean.TRUE.equals(deleted)) {
                // Create unlock event data
                LockRecordData unlockData = new LockRecordData(
                    recordId, userId, sessionId, serverInstance, 
                    LockAction.RELEASE, LocalDateTime.now()
                );
                
                // Publish unlock event
                publishLockEvent(unlockData);
                logger.info("Lock released for record {} by user {} from session {} on server {}", 
                    recordId, userId, sessionId, serverInstance);
                return true;
            } else {
                logger.warn("Failed to delete lock for record {}", recordId);
                return false;
            }
            
        } catch (Exception e) {
            logger.error("Error releasing lock for record " + recordId, e);
            return false;
        }
    }

    /**
     * Checks if a record is currently locked
     */
    public LockRecordData getLockStatus(String recordId) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        try {
            return (LockRecordData) redisTemplate.opsForValue().get(lockKey);
        } catch (Exception e) {
            logger.error("Error checking lock status for record " + recordId, e);
            return null;
        }
    }

    /**
     * Extends the TTL of an existing lock
     */
    public boolean extendLock(String recordId, String userId, String sessionId, long additionalSeconds) {
        String lockKey = LOCK_KEY_PREFIX + recordId;
        
        try {
            LockRecordData currentLock = (LockRecordData) redisTemplate.opsForValue().get(lockKey);
            
            if (currentLock == null) {
                logger.warn("Cannot extend non-existent lock for record {}", recordId);
                return false;
            }
            
            // Verify ownership
            if (!currentLock.getUserId().equals(userId) || !currentLock.getSessionId().equals(sessionId)) {
                logger.warn("Lock extension denied for record {}. Not owned by requesting user/session", recordId);
                return false;
            }
            
            // Extend TTL
            Boolean extended = redisTemplate.expire(lockKey, additionalSeconds, TimeUnit.SECONDS);
            
            if (Boolean.TRUE.equals(extended)) {
                logger.debug("Extended lock TTL for record {} by {} seconds", recordId, additionalSeconds);
                return true;
            }
            
        } catch (Exception e) {
            logger.error("Error extending lock for record " + recordId, e);
        }
        
        return false;
    }

    /**
     * Registers a listener for lock record events
     */
    public void addLockRecordListener(String listenerId, LockRecordListener listener) {
        lockListeners.put(listenerId, listener);
        logger.debug("Added lock record listener: {}", listenerId);
    }

    /**
     * Removes a lock record event listener
     */
    public void removeLockRecordListener(String listenerId) {
        lockListeners.remove(listenerId);
        logger.debug("Removed lock record listener: {}", listenerId);
    }

    /**
     * Publishes a lock record event to the Redis pub/sub channel
     */
    private void publishLockEvent(LockRecordData lockData) {
        CompletableFuture.runAsync(() -> {
            try {
                String message = objectMapper.writeValueAsString(lockData);
                stringRedisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, message);
                logger.debug("Published lock event for record {}: {}", lockData.getRecordId(), lockData.getAction());
            } catch (JsonProcessingException e) {
                logger.error("Error serializing lock event for record " + lockData.getRecordId(), e);
            } catch (Exception e) {
                logger.error("Error publishing lock event for record " + lockData.getRecordId(), e);
            }
        });
    }

    /**
     * Handles incoming lock record messages from other server instances
     */
    private void handleLockRecordMessage(String message) {
        try {
            LockRecordData lockData = objectMapper.readValue(message, LockRecordData.class);
            
            // Notify all registered listeners
            lockListeners.values().forEach(listener -> {
                try {
                    listener.onLockRecordEvent(lockData);
                } catch (Exception e) {
                    logger.error("Error in lock record listener", e);
                }
            });
            
        } catch (JsonProcessingException e) {
            logger.error("Error deserializing lock record message: " + message, e);
        } catch (Exception e) {
            logger.error("Error handling lock record message: " + message, e);
        }
    }

    /**
     * Interface for lock record event listeners
     */
    public interface LockRecordListener {
        void onLockRecordEvent(LockRecordData lockData);
    }

    /**
     * Lock record data structure
     */
    public static class LockRecordData {
        private String recordId;
        private String userId;
        private String sessionId;
        private String serverInstance;
        private LockAction action;
        private LocalDateTime timestamp;

        // Default constructor for Jackson
        public LockRecordData() {}

        public LockRecordData(String recordId, String userId, String sessionId, String serverInstance, 
                             LockAction action, LocalDateTime timestamp) {
            this.recordId = recordId;
            this.userId = userId;
            this.sessionId = sessionId;
            this.serverInstance = serverInstance;
            this.action = action;
            this.timestamp = timestamp;
        }

        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }

        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }

        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }

        public String getServerInstance() { return serverInstance; }
        public void setServerInstance(String serverInstance) { this.serverInstance = serverInstance; }

        public LockAction getAction() { return action; }
        public void setAction(LockAction action) { this.action = action; }

        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }

    /**
     * Lock actions enum
     */
    public enum LockAction {
        ACQUIRE, RELEASE, EXTEND
    }
}