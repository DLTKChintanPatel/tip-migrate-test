package com.tiptech.tipqaservices.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LockNotificationService implements MessageListener {

    private static final Logger logger = LogManager.getLogger(LockNotificationService.class);

    @Autowired
    private RedisMessageListenerContainer redisMessageListenerContainer;

    // In a real implementation, this would be WebSocket sessions or similar
    private final Map<String, WebSocketSessionInfo> activeSessions = new ConcurrentHashMap<>();
    
    private static final String LOCK_CHANNEL = "lock_record";

    @PostConstruct
    public void init() {
        // Subscribe to lock events channel
        redisMessageListenerContainer.addMessageListener(this, new ChannelTopic(LOCK_CHANNEL));
        logger.info("Lock notification service initialized and subscribed to channel: {}", LOCK_CHANNEL);
    }

    @Override
    public void onMessage(Message message, byte[] pattern) {
        try {
            String channel = new String(message.getChannel());
            String messageBody = new String(message.getBody());
            
            logger.debug("Received lock event on channel {}: {}", channel, messageBody);
            
            // Parse the message (in a real implementation, this would be JSON)
            processLockEvent(messageBody);
            
        } catch (Exception e) {
            logger.error("Error processing lock notification message: {}", e.getMessage(), e);
        }
    }

    private void processLockEvent(String messageBody) {
        try {
            // In a real implementation, parse JSON message
            // For now, simple string processing
            if (messageBody.contains("LOCK_ACQUIRED")) {
                handleLockAcquired(messageBody);
            } else if (messageBody.contains("LOCK_RELEASED")) {
                handleLockReleased(messageBody);
            } else if (messageBody.contains("LOCK_EXPIRED")) {
                handleLockExpired(messageBody);
            }
            
        } catch (Exception e) {
            logger.error("Error processing lock event: {}", e.getMessage(), e);
        }
    }

    private void handleLockAcquired(String message) {
        // Extract record information from message
        // Notify relevant users via WebSocket
        logger.debug("Processing lock acquired event: {}", message);
        
        // In a real implementation:
        // 1. Parse message to get record type, record ID, user ID
        // 2. Find users who might be interested (have the record open)
        // 3. Send WebSocket notification to those users
        
        broadcastToInterestedUsers("LOCK_ACQUIRED", message);
    }

    private void handleLockReleased(String message) {
        logger.debug("Processing lock released event: {}", message);
        broadcastToInterestedUsers("LOCK_RELEASED", message);
    }

    private void handleLockExpired(String message) {
        logger.debug("Processing lock expired event: {}", message);
        broadcastToInterestedUsers("LOCK_EXPIRED", message);
    }

    private void broadcastToInterestedUsers(String eventType, String message) {
        // In a real implementation, this would:
        // 1. Determine which users are interested in this record
        // 2. Send WebSocket messages to their active sessions
        // 3. Handle offline users (maybe store notifications)
        
        for (WebSocketSessionInfo session : activeSessions.values()) {
            try {
                if (session.isInterestedInRecord(extractRecordInfo(message))) {
                    sendWebSocketMessage(session, eventType, message);
                }
            } catch (Exception e) {
                logger.error("Error sending notification to session {}: {}", session.getSessionId(), e.getMessage());
            }
        }
    }

    private void sendWebSocketMessage(WebSocketSessionInfo session, String eventType, String message) {
        // In a real implementation, send WebSocket message
        logger.debug("Would send WebSocket message to session {}: {} - {}", 
            session.getSessionId(), eventType, message);
    }

    private String extractRecordInfo(String message) {
        // Extract record type and ID from message
        // This is a simplified implementation
        return message; // Placeholder
    }

    public void registerSession(String sessionId, String userId, String recordType, String recordId) {
        WebSocketSessionInfo sessionInfo = new WebSocketSessionInfo(sessionId, userId, recordType, recordId);
        activeSessions.put(sessionId, sessionInfo);
        logger.debug("Registered session {} for user {} watching {} {}", sessionId, userId, recordType, recordId);
    }

    public void unregisterSession(String sessionId) {
        WebSocketSessionInfo removed = activeSessions.remove(sessionId);
        if (removed != null) {
            logger.debug("Unregistered session {} for user {}", sessionId, removed.getUserId());
        }
    }

    public void notifyLockConflict(String recordType, String recordId, String conflictingUserId, String requestingUserId) {
        String message = String.format("Lock conflict on %s %s: user %s tried to acquire lock held by %s", 
            recordType, recordId, requestingUserId, conflictingUserId);
        
        // Find sessions interested in this record
        activeSessions.values().stream()
            .filter(session -> session.isWatchingRecord(recordType, recordId))
            .forEach(session -> {
                try {
                    sendWebSocketMessage(session, "LOCK_CONFLICT", message);
                } catch (Exception e) {
                    logger.error("Error sending conflict notification: {}", e.getMessage());
                }
            });
    }

    public void notifyRecordModified(String recordType, String recordId, String modifyingUserId) {
        String message = String.format("Record %s %s was modified by %s", recordType, recordId, modifyingUserId);
        
        // Notify users who have the record open but are not the one modifying it
        activeSessions.values().stream()
            .filter(session -> session.isWatchingRecord(recordType, recordId) && 
                !session.getUserId().equals(modifyingUserId))
            .forEach(session -> {
                try {
                    sendWebSocketMessage(session, "RECORD_MODIFIED", message);
                } catch (Exception e) {
                    logger.error("Error sending modification notification: {}", e.getMessage());
                }
            });
    }

    // Inner class to represent WebSocket session information
    private static class WebSocketSessionInfo {
        private final String sessionId;
        private final String userId;
        private final String watchedRecordType;
        private final String watchedRecordId;

        public WebSocketSessionInfo(String sessionId, String userId, String recordType, String recordId) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.watchedRecordType = recordType;
            this.watchedRecordId = recordId;
        }

        public String getSessionId() {
            return sessionId;
        }

        public String getUserId() {
            return userId;
        }

        public boolean isWatchingRecord(String recordType, String recordId) {
            return recordType.equals(watchedRecordType) && recordId.equals(watchedRecordId);
        }

        public boolean isInterestedInRecord(String recordInfo) {
            // Simplified check - in real implementation, parse recordInfo
            return recordInfo.contains(watchedRecordType) && recordInfo.contains(watchedRecordId);
        }
    }
}