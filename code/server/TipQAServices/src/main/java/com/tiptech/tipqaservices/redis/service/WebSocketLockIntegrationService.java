package com.tiptech.tipqaservices.redis.service;

import com.tiptech.tipqaservices.redis.model.LockConflictEvent;
import com.tiptech.tipqaservices.redis.model.LockRecordEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Consumer;

@Service
public class WebSocketLockIntegrationService {
    
    private static final Logger logger = LoggerFactory.getLogger(WebSocketLockIntegrationService.class);
    
    private static final String WS_LOCK_TOPIC = "/topic/lock/";
    private static final String WS_CONFLICT_TOPIC = "/topic/conflict/";
    private static final String WS_USER_TOPIC = "/user/topic/lock/";
    
    @Autowired
    private RedisLockEventService redisLockEventService;
    
    @Autowired(required = false)
    private SimpMessagingTemplate messagingTemplate;
    
    private final Map<String, String> recordToUserSessionMap = new ConcurrentHashMap<>();
    private final Map<String, String> sessionToUserMap = new ConcurrentHashMap<>();
    
    @PostConstruct
    public void initialize() {
        if (messagingTemplate != null) {
            setupRedisEventListeners();
            logger.info("WebSocket Lock Integration Service initialized");
        } else {
            logger.warn("SimpMessagingTemplate not available - WebSocket integration disabled");
        }
    }
    
    private void setupRedisEventListeners() {
        Consumer<LockRecordEvent> lockEventListener = this::handleRedisLockEvent;
        Consumer<LockConflictEvent> conflictEventListener = this::handleRedisConflictEvent;
        
        redisLockEventService.addLockEventListener(lockEventListener);
        redisLockEventService.addConflictEventListener(conflictEventListener);
    }
    
    private void handleRedisLockEvent(LockRecordEvent event) {
        if (messagingTemplate == null) return;
        
        try {
            switch (event.getEventType()) {
                case LOCK_ACQUIRED:
                    handleLockAcquired(event);
                    break;
                case LOCK_RELEASED:
                    handleLockReleased(event);
                    break;
                case LOCK_HEARTBEAT:
                    handleLockHeartbeat(event);
                    break;
            }
        } catch (Exception e) {
            logger.error("Error handling Redis lock event in WebSocket integration", e);
        }
    }
    
    private void handleRedisConflictEvent(LockConflictEvent event) {
        if (messagingTemplate == null) return;
        
        try {
            WebSocketLockMessage conflictMessage = new WebSocketLockMessage(
                event.getRecordId(),
                event.getConflictingUserId(),
                event.getConflictingSessionId(),
                "CONFLICT",
                event.getConflictMessage(),
                event.getTimestamp().toString(),
                event.getConflictType().toString()
            );
            
            messagingTemplate.convertAndSend(
                WS_CONFLICT_TOPIC + event.getRecordId(), 
                conflictMessage
            );
            
            if (event.getConflictingUserId() != null) {
                messagingTemplate.convertAndSendToUser(
                    event.getConflictingUserId(),
                    "/topic/lock/conflict",
                    conflictMessage
                );
            }
            
            logger.debug("Sent conflict notification to WebSocket clients for record: {}", 
                        event.getRecordId());
            
        } catch (Exception e) {
            logger.error("Error sending conflict event to WebSocket", e);
        }
    }
    
    private void handleLockAcquired(LockRecordEvent event) {
        recordToUserSessionMap.put(event.getRecordId(), event.getSessionId());
        sessionToUserMap.put(event.getSessionId(), event.getUserId());
        
        WebSocketLockMessage message = new WebSocketLockMessage(
            event.getRecordId(),
            event.getUserId(),
            event.getSessionId(),
            "LOCKED",
            "Record has been locked by another user",
            event.getTimestamp().toString(),
            event.getRecordType()
        );
        
        messagingTemplate.convertAndSend(WS_LOCK_TOPIC + event.getRecordId(), message);
        
        logger.debug("Sent lock acquired notification to WebSocket clients for record: {}", 
                    event.getRecordId());
    }
    
    private void handleLockReleased(LockRecordEvent event) {
        recordToUserSessionMap.remove(event.getRecordId());
        sessionToUserMap.remove(event.getSessionId());
        
        WebSocketLockMessage message = new WebSocketLockMessage(
            event.getRecordId(),
            event.getUserId(),
            event.getSessionId(),
            "UNLOCKED",
            "Record has been unlocked and is available for editing",
            event.getTimestamp().toString(),
            event.getRecordType()
        );
        
        messagingTemplate.convertAndSend(WS_LOCK_TOPIC + event.getRecordId(), message);
        
        logger.debug("Sent lock released notification to WebSocket clients for record: {}", 
                    event.getRecordId());
    }
    
    private void handleLockHeartbeat(LockRecordEvent event) {
        logger.trace("Received heartbeat for record: {} from server: {}", 
                    event.getRecordId(), event.getServerInstanceId());
    }
    
    public void notifyLockAcquisition(String recordId, String userId, String sessionId, 
                                     String recordType, Long recordVersion) {
        redisLockEventService.publishLockAcquired(recordId, userId, sessionId, recordType, recordVersion);
    }
    
    public void notifyLockRelease(String recordId, String userId, String sessionId, 
                                 String recordType, Long recordVersion) {
        redisLockEventService.publishLockReleased(recordId, userId, sessionId, recordType, recordVersion);
    }
    
    public void notifyLockConflict(String recordId, String conflictingUserId, String conflictingSessionId,
                                  String currentLockOwnerUserId, String currentLockOwnerSessionId,
                                  LockConflictEvent.ConflictType conflictType, String recordType,
                                  Long attemptedVersion, Long currentVersion, String conflictMessage) {
        redisLockEventService.publishLockConflict(
            recordId, conflictingUserId, conflictingSessionId,
            currentLockOwnerUserId, currentLockOwnerSessionId,
            conflictType, recordType, attemptedVersion, currentVersion, conflictMessage
        );
    }
    
    public boolean isRecordLocked(String recordId) {
        return recordToUserSessionMap.containsKey(recordId);
    }
    
    public String getRecordLockOwner(String recordId) {
        String sessionId = recordToUserSessionMap.get(recordId);
        return sessionId != null ? sessionToUserMap.get(sessionId) : null;
    }
    
    public void sendDirectLockWarning(String userId, String recordId, String warningMessage) {
        if (messagingTemplate == null) return;
        
        try {
            WebSocketLockMessage warning = new WebSocketLockMessage(
                recordId,
                userId,
                null,
                "WARNING",
                warningMessage,
                java.time.LocalDateTime.now().toString(),
                null
            );
            
            messagingTemplate.convertAndSendToUser(
                userId,
                "/topic/lock/warning",
                warning
            );
            
            logger.debug("Sent direct lock warning to user: {} for record: {}", userId, recordId);
            
        } catch (Exception e) {
            logger.error("Error sending direct lock warning", e);
        }
    }
    
    public static class WebSocketLockMessage {
        private String recordId;
        private String userId;
        private String sessionId;
        private String eventType;
        private String message;
        private String timestamp;
        private String metadata;
        
        public WebSocketLockMessage() {}
        
        public WebSocketLockMessage(String recordId, String userId, String sessionId, 
                                   String eventType, String message, String timestamp, String metadata) {
            this.recordId = recordId;
            this.userId = userId;
            this.sessionId = sessionId;
            this.eventType = eventType;
            this.message = message;
            this.timestamp = timestamp;
            this.metadata = metadata;
        }
        
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getEventType() { return eventType; }
        public void setEventType(String eventType) { this.eventType = eventType; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
        
        public String getMetadata() { return metadata; }
        public void setMetadata(String metadata) { this.metadata = metadata; }
    }
}