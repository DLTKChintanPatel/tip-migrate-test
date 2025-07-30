// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

@Service
public class WebSocketLockSyncService {
    
    private static final Logger logger = LogManager.getLogger(WebSocketLockSyncService.class);
    private static final String LOCK_CHANNEL = "lock_record";
    private static final String LOCK_TIMEOUT_CHANNEL = "lock_timeout";
    private static final String LOCK_CONFLICT_CHANNEL = "lock_conflict";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final ScheduledExecutorService timeoutScheduler = Executors.newScheduledThreadPool(5);
    
    private final Map<String, LockSession> activeLocks = new ConcurrentHashMap<>();
    private final Map<String, Long> lockTimeouts = new ConcurrentHashMap<>();
    
    @PostConstruct
    public void initialize() {
        setupRedisListeners();
        startTimeoutMonitor();
        logger.info("WebSocket Lock Sync Service initialized");
    }
    
    @PreDestroy
    public void cleanup() {
        timeoutScheduler.shutdown();
        try {
            if (!timeoutScheduler.awaitTermination(5, TimeUnit.SECONDS)) {
                timeoutScheduler.shutdownNow();
            }
        } catch (InterruptedException e) {
            timeoutScheduler.shutdownNow();
            Thread.currentThread().interrupt();
        }
    }
    
    private void setupRedisListeners() {
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                String channel = new String(message.getChannel());
                String body = new String(message.getBody());
                handleRedisMessage(channel, body);
            } catch (Exception e) {
                logger.error("Error processing Redis message", e);
            }
        }, new ChannelTopic(LOCK_CHANNEL));
        
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                String channel = new String(message.getChannel());
                String body = new String(message.getBody());
                handleTimeoutMessage(channel, body);
            } catch (Exception e) {
                logger.error("Error processing Redis timeout message", e);
            }
        }, new ChannelTopic(LOCK_TIMEOUT_CHANNEL));
        
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                String channel = new String(message.getChannel());
                String body = new String(message.getBody());
                handleConflictMessage(channel, body);
            } catch (Exception e) {
                logger.error("Error processing Redis conflict message", e);
            }
        }, new ChannelTopic(LOCK_CONFLICT_CHANNEL));
    }
    
    public boolean acquireLock(String recordId, String moduleCode, String userId, String sessionId, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        LockSession session = new LockSession(userId, sessionId, System.currentTimeMillis());
        
        try {
            LockSession existingLock = activeLocks.get(lockKey);
            if (existingLock != null && !existingLock.getUserId().equals(userId)) {
                publishConflictMessage(lockKey, session, existingLock);
                return false;
            }
            
            activeLocks.put(lockKey, session);
            lockTimeouts.put(lockKey, System.currentTimeMillis() + TimeUnit.MINUTES.toMillis(30));
            
            LockMessage message = new LockMessage("ACQUIRE", lockKey, session);
            publishLockMessage(message);
            
            broadcastLockStatus(lockKey, "LOCKED", userId, sessionId);
            
            logger.info("Lock acquired for record: {} by user: {} session: {}", lockKey, userId, sessionId);
            return true;
            
        } catch (Exception e) {
            logger.error("Error acquiring lock for record: " + lockKey, e);
            return false;
        }
    }
    
    public boolean releaseLock(String recordId, String moduleCode, String userId, String sessionId, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        
        try {
            LockSession existingLock = activeLocks.get(lockKey);
            if (existingLock == null) {
                return true;
            }
            
            if (!existingLock.getUserId().equals(userId) && !existingLock.getSessionId().equals(sessionId)) {
                logger.warn("Unauthorized attempt to release lock: {} by user: {} session: {}", lockKey, userId, sessionId);
                return false;
            }
            
            activeLocks.remove(lockKey);
            lockTimeouts.remove(lockKey);
            
            LockMessage message = new LockMessage("RELEASE", lockKey, existingLock);
            publishLockMessage(message);
            
            broadcastLockStatus(lockKey, "UNLOCKED", userId, sessionId);
            
            logger.info("Lock released for record: {} by user: {} session: {}", lockKey, userId, sessionId);
            return true;
            
        } catch (Exception e) {
            logger.error("Error releasing lock for record: " + lockKey, e);
            return false;
        }
    }
    
    public LockStatus getLockStatus(String recordId, String moduleCode, String businessUnit) {
        String lockKey = generateLockKey(recordId, moduleCode, businessUnit);
        LockSession session = activeLocks.get(lockKey);
        
        if (session == null) {
            return new LockStatus(false, null, null, null);
        }
        
        return new LockStatus(true, session.getUserId(), session.getSessionId(), session.getAcquiredAt());
    }
    
    public void cleanupSessionLocks(String sessionId) {
        try {
            activeLocks.entrySet().removeIf(entry -> {
                if (entry.getValue().getSessionId().equals(sessionId)) {
                    String lockKey = entry.getKey();
                    lockTimeouts.remove(lockKey);
                    
                    LockMessage message = new LockMessage("CLEANUP", lockKey, entry.getValue());
                    publishLockMessage(message);
                    
                    broadcastLockStatus(lockKey, "UNLOCKED", entry.getValue().getUserId(), sessionId);
                    
                    logger.info("Cleaned up lock: {} for session: {}", lockKey, sessionId);
                    return true;
                }
                return false;
            });
        } catch (Exception e) {
            logger.error("Error cleaning up locks for session: " + sessionId, e);
        }
    }
    
    private void handleRedisMessage(String channel, String messageBody) {
        try {
            LockMessage message = objectMapper.readValue(messageBody, LockMessage.class);
            String lockKey = message.getLockKey();
            
            switch (message.getAction()) {
                case "ACQUIRE":
                    if (!activeLocks.containsKey(lockKey)) {
                        activeLocks.put(lockKey, message.getSession());
                        lockTimeouts.put(lockKey, System.currentTimeMillis() + TimeUnit.MINUTES.toMillis(30));
                    }
                    broadcastLockStatus(lockKey, "LOCKED", message.getSession().getUserId(), message.getSession().getSessionId());
                    break;
                    
                case "RELEASE":
                case "CLEANUP":
                    activeLocks.remove(lockKey);
                    lockTimeouts.remove(lockKey);
                    broadcastLockStatus(lockKey, "UNLOCKED", message.getSession().getUserId(), message.getSession().getSessionId());
                    break;
                    
                case "TIMEOUT":
                    activeLocks.remove(lockKey);
                    lockTimeouts.remove(lockKey);
                    broadcastLockStatus(lockKey, "TIMEOUT", message.getSession().getUserId(), message.getSession().getSessionId());
                    break;
            }
            
        } catch (Exception e) {
            logger.error("Error handling Redis lock message", e);
        }
    }
    
    private void handleTimeoutMessage(String channel, String messageBody) {
        try {
            TimeoutMessage message = objectMapper.readValue(messageBody, TimeoutMessage.class);
            String lockKey = message.getLockKey();
            
            LockSession session = activeLocks.get(lockKey);
            if (session != null) {
                activeLocks.remove(lockKey);
                lockTimeouts.remove(lockKey);
                
                LockMessage lockMessage = new LockMessage("TIMEOUT", lockKey, session);
                publishLockMessage(lockMessage);
                
                broadcastLockStatus(lockKey, "TIMEOUT", session.getUserId(), session.getSessionId());
                
                logger.warn("Lock timed out for record: {} user: {}", lockKey, session.getUserId());
            }
            
        } catch (Exception e) {
            logger.error("Error handling timeout message", e);
        }
    }
    
    private void handleConflictMessage(String channel, String messageBody) {
        try {
            ConflictMessage message = objectMapper.readValue(messageBody, ConflictMessage.class);
            
            broadcastConflictNotification(message.getLockKey(), message.getRequestingSession(), message.getExistingSession());
            
        } catch (Exception e) {
            logger.error("Error handling conflict message", e);
        }
    }
    
    private void publishLockMessage(LockMessage message) {
        try {
            String json = objectMapper.writeValueAsString(message);
            redisTemplate.convertAndSend(LOCK_CHANNEL, json);
        } catch (JsonProcessingException e) {
            logger.error("Error publishing lock message", e);
        }
    }
    
    private void publishConflictMessage(String lockKey, LockSession requestingSession, LockSession existingSession) {
        try {
            ConflictMessage message = new ConflictMessage(lockKey, requestingSession, existingSession);
            String json = objectMapper.writeValueAsString(message);
            redisTemplate.convertAndSend(LOCK_CONFLICT_CHANNEL, json);
        } catch (JsonProcessingException e) {
            logger.error("Error publishing conflict message", e);
        }
    }
    
    private void broadcastLockStatus(String lockKey, String status, String userId, String sessionId) {
        try {
            LockStatusMessage message = new LockStatusMessage(lockKey, status, userId, sessionId, System.currentTimeMillis());
            messagingTemplate.convertAndSend("/topics/lock-status", message);
            messagingTemplate.convertAndSend("/topics/lock-status-" + lockKey, message);
        } catch (Exception e) {
            logger.error("Error broadcasting lock status", e);
        }
    }
    
    private void broadcastConflictNotification(String lockKey, LockSession requestingSession, LockSession existingSession) {
        try {
            ConflictNotification notification = new ConflictNotification(
                lockKey, 
                requestingSession.getUserId(), 
                existingSession.getUserId(),
                "Another user is currently editing this record. Please refresh to see the latest changes."
            );
            
            messagingTemplate.convertAndSend("/topics/lock-conflict", notification);
            messagingTemplate.convertAndSend("/topics/lock-conflict-" + lockKey, notification);
            
        } catch (Exception e) {
            logger.error("Error broadcasting conflict notification", e);
        }
    }
    
    private void startTimeoutMonitor() {
        timeoutScheduler.scheduleAtFixedRate(() -> {
            try {
                long currentTime = System.currentTimeMillis();
                
                lockTimeouts.entrySet().removeIf(entry -> {
                    if (entry.getValue() <= currentTime) {
                        String lockKey = entry.getKey();
                        
                        try {
                            TimeoutMessage message = new TimeoutMessage(lockKey, currentTime);
                            String json = objectMapper.writeValueAsString(message);
                            redisTemplate.convertAndSend(LOCK_TIMEOUT_CHANNEL, json);
                        } catch (Exception e) {
                            logger.error("Error publishing timeout message for lock: " + lockKey, e);
                        }
                        
                        return true;
                    }
                    return false;
                });
                
            } catch (Exception e) {
                logger.error("Error in timeout monitor", e);
            }
        }, 1, 1, TimeUnit.MINUTES);
    }
    
    private String generateLockKey(String recordId, String moduleCode, String businessUnit) {
        return String.format("%s:%s:%s", moduleCode, recordId, businessUnit);
    }
    
    public static class LockSession {
        private String userId;
        private String sessionId;
        private long acquiredAt;
        
        public LockSession() {}
        
        public LockSession(String userId, String sessionId, long acquiredAt) {
            this.userId = userId;
            this.sessionId = sessionId;
            this.acquiredAt = acquiredAt;
        }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public long getAcquiredAt() { return acquiredAt; }
        public void setAcquiredAt(long acquiredAt) { this.acquiredAt = acquiredAt; }
    }
    
    public static class LockStatus {
        private boolean locked;
        private String userId;
        private String sessionId;
        private Long acquiredAt;
        
        public LockStatus(boolean locked, String userId, String sessionId, Long acquiredAt) {
            this.locked = locked;
            this.userId = userId;
            this.sessionId = sessionId;
            this.acquiredAt = acquiredAt;
        }
        
        public boolean isLocked() { return locked; }
        public String getUserId() { return userId; }
        public String getSessionId() { return sessionId; }
        public Long getAcquiredAt() { return acquiredAt; }
    }
    
    public static class LockMessage {
        private String action;
        private String lockKey;
        private LockSession session;
        
        public LockMessage() {}
        
        public LockMessage(String action, String lockKey, LockSession session) {
            this.action = action;
            this.lockKey = lockKey;
            this.session = session;
        }
        
        public String getAction() { return action; }
        public void setAction(String action) { this.action = action; }
        
        public String getLockKey() { return lockKey; }
        public void setLockKey(String lockKey) { this.lockKey = lockKey; }
        
        public LockSession getSession() { return session; }
        public void setSession(LockSession session) { this.session = session; }
    }
    
    public static class TimeoutMessage {
        private String lockKey;
        private long timeoutAt;
        
        public TimeoutMessage() {}
        
        public TimeoutMessage(String lockKey, long timeoutAt) {
            this.lockKey = lockKey;
            this.timeoutAt = timeoutAt;
        }
        
        public String getLockKey() { return lockKey; }
        public void setLockKey(String lockKey) { this.lockKey = lockKey; }
        
        public long getTimeoutAt() { return timeoutAt; }
        public void setTimeoutAt(long timeoutAt) { this.timeoutAt = timeoutAt; }
    }
    
    public static class ConflictMessage {
        private String lockKey;
        private LockSession requestingSession;
        private LockSession existingSession;
        
        public ConflictMessage() {}
        
        public ConflictMessage(String lockKey, LockSession requestingSession, LockSession existingSession) {
            this.lockKey = lockKey;
            this.requestingSession = requestingSession;
            this.existingSession = existingSession;
        }
        
        public String getLockKey() { return lockKey; }
        public void setLockKey(String lockKey) { this.lockKey = lockKey; }
        
        public LockSession getRequestingSession() { return requestingSession; }
        public void setRequestingSession(LockSession requestingSession) { this.requestingSession = requestingSession; }
        
        public LockSession getExistingSession() { return existingSession; }
        public void setExistingSession(LockSession existingSession) { this.existingSession = existingSession; }
    }
    
    public static class LockStatusMessage {
        private String lockKey;
        private String status;
        private String userId;
        private String sessionId;
        private long timestamp;
        
        public LockStatusMessage(String lockKey, String status, String userId, String sessionId, long timestamp) {
            this.lockKey = lockKey;
            this.status = status;
            this.userId = userId;
            this.sessionId = sessionId;
            this.timestamp = timestamp;
        }
        
        public String getLockKey() { return lockKey; }
        public String getStatus() { return status; }
        public String getUserId() { return userId; }
        public String getSessionId() { return sessionId; }
        public long getTimestamp() { return timestamp; }
    }
    
    public static class ConflictNotification {
        private String lockKey;
        private String requestingUser;
        private String existingUser;
        private String message;
        
        public ConflictNotification(String lockKey, String requestingUser, String existingUser, String message) {
            this.lockKey = lockKey;
            this.requestingUser = requestingUser;
            this.existingUser = existingUser;
            this.message = message;
        }
        
        public String getLockKey() { return lockKey; }
        public String getRequestingUser() { return requestingUser; }
        public String getExistingUser() { return existingUser; }
        public String getMessage() { return message; }
    }
}