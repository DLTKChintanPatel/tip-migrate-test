// LINT_TAG ENHANCED_PUSH_NOTIFICATION_SERVICE_WITH_REDIS_BACKEND
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import com.tiptech.tipqaweb.dto.WebSocketMessage;
import com.tiptech.tipqaweb.dto.LockRecordEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicBoolean;

@Service(value = "EnhancedPushNotificationService")
public class EnhancedPushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {

    private static final Logger logger = LoggerFactory.getLogger(EnhancedPushNotificationService.class);

    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final RedisTemplate<String, String> stringRedisTemplate;
    private final ChannelTopic websocketMessageTopic;
    private final ChannelTopic lockRecordTopic;
    private final ObjectMapper objectMapper;
    private final String currentNodeId;

    @Autowired
    public EnhancedPushNotificationService(
            SimpMessagingTemplate messagingTemplate,
            RedisTemplate<String, String> stringRedisTemplate,
            ChannelTopic websocketMessageTopic,
            ChannelTopic lockRecordTopic,
            ObjectMapper objectMapper) {
        this.messagingTemplate = messagingTemplate;
        this.stringRedisTemplate = stringRedisTemplate;
        this.websocketMessageTopic = websocketMessageTopic;
        this.lockRecordTopic = lockRecordTopic;
        this.objectMapper = objectMapper;
        this.currentNodeId = NodeStatus.getNodeId();
    }

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
        logger.info("WebSocket broker availability changed: {}", event.isBrokerAvailable());
    }

    public void publish(String topic, String message) {
        try {
            // Send to local clients immediately
            messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
            
            // Publish to Redis for other nodes
            WebSocketMessage wsMessage = new WebSocketMessage(
                String.format("/topics/%s", topic), 
                message, 
                currentNodeId
            );
            
            String redisMessage = objectMapper.writeValueAsString(wsMessage);
            stringRedisTemplate.convertAndSend(websocketMessageTopic.getTopic(), redisMessage);
            
            logger.debug("Published message to topic '{}' locally and via Redis", topic);
            
        } catch (Exception e) {
            logger.error("Error publishing message to topic '{}': {}", topic, e.getMessage(), e);
        }
    }

    public void publish(String topic, Object message) {
        try {
            String jsonMessage = objectMapper.writeValueAsString(message);
            publish(topic, jsonMessage);
        } catch (Exception e) {
            logger.error("Error serializing and publishing message to topic '{}': {}", topic, e.getMessage(), e);
        }
    }

    public void publishToUser(String sessionId, String destination, Object message) {
        try {
            // Send to local user if session exists locally
            messagingTemplate.convertAndSendToUser(sessionId, destination, message);
            
            // Publish to Redis for other nodes
            WebSocketMessage wsMessage = new WebSocketMessage(
                destination, 
                sessionId, 
                message, 
                currentNodeId
            );
            
            String redisMessage = objectMapper.writeValueAsString(wsMessage);
            stringRedisTemplate.convertAndSend(websocketMessageTopic.getTopic(), redisMessage);
            
            logger.debug("Published user message to session '{}' at destination '{}'", sessionId, destination);
            
        } catch (Exception e) {
            logger.error("Error publishing user message to session '{}': {}", sessionId, e.getMessage(), e);
        }
    }

    public void publishLockEvent(String recordId, String recordType, String action, String userId, String sessionId) {
        try {
            LockRecordEvent lockEvent = new LockRecordEvent(
                recordId, recordType, action, userId, sessionId, currentNodeId
            );
            
            // Send locally immediately
            String topic = String.format("/topics/lock/%s", recordType);
            messagingTemplate.convertAndSend(topic, lockEvent);
            
            // Publish to Redis for other nodes
            String redisMessage = objectMapper.writeValueAsString(lockEvent);
            stringRedisTemplate.convertAndSend(lockRecordTopic.getTopic(), redisMessage);
            
            logger.info("Published lock event: {} {} {} by user {} in session {}", 
                action, recordType, recordId, userId, sessionId);
                
        } catch (Exception e) {
            logger.error("Error publishing lock event for {} {}: {}", recordType, recordId, e.getMessage(), e);
        }
    }

    public void publishRefreshNotification(String recordId, String recordType, String userId, String sessionId) {
        try {
            RefreshNotification notification = new RefreshNotification(
                recordId, recordType, userId, sessionId, "RECORD_UPDATED", currentNodeId
            );
            
            String topic = String.format("refresh_%s_%s", recordType, recordId);
            publish(topic, notification);
            
            logger.info("Published refresh notification for {} {} to user {} in session {}", 
                recordType, recordId, userId, sessionId);
                
        } catch (Exception e) {
            logger.error("Error publishing refresh notification for {} {}: {}", recordType, recordId, e.getMessage(), e);
        }
    }

    public void publishSessionTimeoutWarning(String sessionId, String userId, int minutesRemaining) {
        try {
            SessionTimeoutWarning warning = new SessionTimeoutWarning(
                sessionId, userId, minutesRemaining, currentNodeId
            );
            
            publishToUser(sessionId, "/queue/session/timeout", warning);
            
            logger.debug("Published session timeout warning to user {} ({} minutes remaining)", 
                userId, minutesRemaining);
                
        } catch (Exception e) {
            logger.error("Error publishing session timeout warning for user {}: {}", userId, e.getMessage(), e);
        }
    }

    public boolean isBrokerAvailable() {
        return brokerAvailable.get();
    }

    // Inner classes for message types
    public static class RefreshNotification {
        private String recordId;
        private String recordType;
        private String userId;
        private String sessionId;
        private String notificationType;
        private String sourceNodeId;
        private long timestamp;

        public RefreshNotification() {
        }

        public RefreshNotification(String recordId, String recordType, String userId, String sessionId, String notificationType, String sourceNodeId) {
            this.recordId = recordId;
            this.recordType = recordType;
            this.userId = userId;
            this.sessionId = sessionId;
            this.notificationType = notificationType;
            this.sourceNodeId = sourceNodeId;
            this.timestamp = System.currentTimeMillis();
        }

        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getNotificationType() { return notificationType; }
        public void setNotificationType(String notificationType) { this.notificationType = notificationType; }
        
        public String getSourceNodeId() { return sourceNodeId; }
        public void setSourceNodeId(String sourceNodeId) { this.sourceNodeId = sourceNodeId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }

    public static class SessionTimeoutWarning {
        private String sessionId;
        private String userId;
        private int minutesRemaining;
        private String sourceNodeId;
        private long timestamp;

        public SessionTimeoutWarning() {
        }

        public SessionTimeoutWarning(String sessionId, String userId, int minutesRemaining, String sourceNodeId) {
            this.sessionId = sessionId;
            this.userId = userId;
            this.minutesRemaining = minutesRemaining;
            this.sourceNodeId = sourceNodeId;
            this.timestamp = System.currentTimeMillis();
        }

        // Getters and setters
        public String getSessionId() { return sessionId; }
        public void setSessionId(String sessionId) { this.sessionId = sessionId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public int getMinutesRemaining() { return minutesRemaining; }
        public void setMinutesRemaining(int minutesRemaining) { this.minutesRemaining = minutesRemaining; }
        
        public String getSourceNodeId() { return sourceNodeId; }
        public void setSourceNodeId(String sourceNodeId) { this.sourceNodeId = sourceNodeId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }
}