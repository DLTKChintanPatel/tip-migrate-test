// LINT_TAG C8F5A2D9E6B3F0C7A4E1D8B5F2C9E6A3F0D7B4E1C8F5A2D9E6B3F0C7A4E1D8B5
/*
 * Offline Message Queue Service
 * Queues messages for offline clients and delivers them when they reconnect
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@Service
public class OfflineMessageQueueService {

    private static final Logger logger = LogManager.getLogger(OfflineMessageQueueService.class);
    private static final String QUEUE_PREFIX = "offline_queue:";
    private static final int MESSAGE_TTL_HOURS = 24;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private WebSocketConnectionManager connectionManager;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public void queueMessageForUser(String userId, String destination, Object message) {
        try {
            if (!isUserOnline(userId)) {
                QueuedMessage queuedMessage = new QueuedMessage(
                    destination,
                    message,
                    LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)
                );

                String queueKey = QUEUE_PREFIX + userId;
                String messageJson = objectMapper.writeValueAsString(queuedMessage);
                
                redisTemplate.opsForList().leftPush(queueKey, messageJson);
                redisTemplate.expire(queueKey, MESSAGE_TTL_HOURS, TimeUnit.HOURS);
                
                logger.info("Queued message for offline user: {} to destination: {}", userId, destination);
            } else {
                connectionManager.sendToUser(userId, destination, message);
            }
        } catch (Exception e) {
            logger.error("Failed to queue message for user: {}", userId, e);
        }
    }

    public void deliverQueuedMessages(String userId) {
        try {
            String queueKey = QUEUE_PREFIX + userId;
            List<Object> messages = redisTemplate.opsForList().range(queueKey, 0, -1);
            
            if (messages != null && !messages.isEmpty()) {
                logger.info("Delivering {} queued messages to user: {}", messages.size(), userId);
                
                for (Object messageObj : messages) {
                    try {
                        String messageJson = (String) messageObj;
                        QueuedMessage queuedMessage = objectMapper.readValue(messageJson, QueuedMessage.class);
                        
                        LocalDateTime messageTime = LocalDateTime.parse(queuedMessage.getTimestamp(), DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                        if (messageTime.isAfter(LocalDateTime.now().minusHours(MESSAGE_TTL_HOURS))) {
                            connectionManager.sendToUser(userId, queuedMessage.getDestination(), queuedMessage.getMessage());
                        }
                    } catch (Exception e) {
                        logger.error("Failed to deliver queued message to user: {}", userId, e);
                    }
                }
                
                redisTemplate.delete(queueKey);
            }
        } catch (Exception e) {
            logger.error("Failed to deliver queued messages for user: {}", userId, e);
        }
    }

    public void queueLockNotification(String userId, String moduleCode, Long lockSN, String businessUnit, String lockStatus) {
        Map<String, Object> notification = new HashMap<>();
        notification.put("type", "LOCK_NOTIFICATION");
        notification.put("moduleCode", moduleCode);
        notification.put("lockSN", lockSN);
        notification.put("businessUnit", businessUnit);
        notification.put("lockStatus", lockStatus);
        notification.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        String destination = String.format("/queue/lock/%s/%d/%s", moduleCode, lockSN, businessUnit);
        queueMessageForUser(userId, destination, notification);
    }

    public void broadcastLockNotificationWithQueue(String moduleCode, Long lockSN, String businessUnit, String lockStatus) {
        try {
            Map<String, WebSocketConnectionManager.ConnectionInfo> activeConnections = connectionManager.getActiveConnections();
            
            Map<String, Object> notification = new HashMap<>();
            notification.put("type", "LOCK_NOTIFICATION");
            notification.put("moduleCode", moduleCode);
            notification.put("lockSN", lockSN);
            notification.put("businessUnit", businessUnit);
            notification.put("lockStatus", lockStatus);
            notification.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            String topicDestination = String.format("/topics/lock/%s/%d/%s", moduleCode, lockSN, businessUnit);
            
            for (WebSocketConnectionManager.ConnectionInfo connection : activeConnections.values()) {
                try {
                    connectionManager.sendToUser(connection.getUserId(), topicDestination, notification);
                } catch (Exception e) {
                    queueMessageForUser(connection.getUserId(), topicDestination, notification);
                }
            }
            
        } catch (Exception e) {
            logger.error("Failed to broadcast lock notification with queue", e);
        }
    }

    public int getQueueSize(String userId) {
        try {
            String queueKey = QUEUE_PREFIX + userId;
            Long size = redisTemplate.opsForList().size(queueKey);
            return size != null ? size.intValue() : 0;
        } catch (Exception e) {
            logger.error("Failed to get queue size for user: {}", userId, e);
            return 0;
        }
    }

    public void clearQueue(String userId) {
        try {
            String queueKey = QUEUE_PREFIX + userId;
            redisTemplate.delete(queueKey);
            logger.info("Cleared message queue for user: {}", userId);
        } catch (Exception e) {
            logger.error("Failed to clear queue for user: {}", userId, e);
        }
    }

    private boolean isUserOnline(String userId) {
        Map<String, WebSocketConnectionManager.ConnectionInfo> activeConnections = connectionManager.getActiveConnections();
        return activeConnections.values().stream()
                .anyMatch(conn -> userId.equals(conn.getUserId()));
    }

    public static class QueuedMessage {
        private String destination;
        private Object message;
        private String timestamp;

        public QueuedMessage() {}

        public QueuedMessage(String destination, Object message, String timestamp) {
            this.destination = destination;
            this.message = message;
            this.timestamp = timestamp;
        }

        public String getDestination() { return destination; }
        public void setDestination(String destination) { this.destination = destination; }
        
        public Object getMessage() { return message; }
        public void setMessage(Object message) { this.message = message; }
        
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
    }
}