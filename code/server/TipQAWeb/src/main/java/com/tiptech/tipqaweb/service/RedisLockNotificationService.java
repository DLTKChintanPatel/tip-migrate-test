// LINT_TAG F9E6D3C0A7B4E1F8C5A2D6E9F3B7C4E0A8D5F2C9E6A3B7D0F4E1C8A5B2D9F6
/*
 * Redis-based Lock Notification Service
 * Handles cross-server WebSocket synchronization for record locking
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RedisLockNotificationService {

    private static final Logger logger = LogManager.getLogger(RedisLockNotificationService.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Map<String, LocalDateTime> messageDeduplicationCache = new ConcurrentHashMap<>();
    private final String nodeId = NodeStatus.getNodeId();

    public void publishLockNotification(String moduleCode, Long lockSN, String businessUnit, 
                                      String lockStatus, String userId, String sessionId) {
        try {
            Map<String, Object> message = new HashMap<>();
            message.put("moduleCode", moduleCode);
            message.put("lockSN", lockSN);
            message.put("businessUnit", businessUnit);
            message.put("lockStatus", lockStatus);
            message.put("userId", userId);
            message.put("sessionId", sessionId);
            message.put("timestamp", LocalDateTime.now().toString());
            message.put("nodeId", nodeId);
            message.put("messageId", generateMessageId(moduleCode, lockSN, businessUnit, lockStatus));

            String topic = "lock_record";
            redisTemplate.convertAndSend(topic, message);
            
            logger.info("Published lock notification to Redis: {}/{}/{} - Status: {}", 
                       moduleCode, lockSN, businessUnit, lockStatus);
            
        } catch (Exception e) {
            logger.error("Failed to publish lock notification to Redis", e);
        }
    }

    public void publishHeartbeat(String connectionId, String userId) {
        try {
            Map<String, Object> heartbeat = new HashMap<>();
            heartbeat.put("connectionId", connectionId);
            heartbeat.put("userId", userId);
            heartbeat.put("nodeId", nodeId);
            heartbeat.put("timestamp", LocalDateTime.now().toString());
            
            redisTemplate.convertAndSend("websocket_heartbeat", heartbeat);
            
        } catch (Exception e) {
            logger.error("Failed to publish heartbeat to Redis", e);
        }
    }

    public void publishConnectionEvent(String eventType, String connectionId, String userId) {
        try {
            Map<String, Object> event = new HashMap<>();
            event.put("eventType", eventType); // CONNECT, DISCONNECT
            event.put("connectionId", connectionId);
            event.put("userId", userId);
            event.put("nodeId", nodeId);
            event.put("timestamp", LocalDateTime.now().toString());
            
            redisTemplate.convertAndSend("websocket_connection", event);
            
        } catch (Exception e) {
            logger.error("Failed to publish connection event to Redis", e);
        }
    }

    public MessageListenerAdapter lockRecordListener() {
        return new MessageListenerAdapter(this, "handleLockRecordMessage");
    }

    public MessageListenerAdapter heartbeatListener() {
        return new MessageListenerAdapter(this, "handleHeartbeatMessage");
    }

    public MessageListenerAdapter connectionListener() {
        return new MessageListenerAdapter(this, "handleConnectionMessage");
    }

    public void handleLockRecordMessage(String message) {
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> data = objectMapper.readValue(message, Map.class);
            
            String sourceNodeId = (String) data.get("nodeId");
            String messageId = (String) data.get("messageId");
            
            if (nodeId.equals(sourceNodeId)) {
                return;
            }
            
            if (isDuplicateMessage(messageId)) {
                return;
            }
            
            String moduleCode = (String) data.get("moduleCode");
            Object lockSNObj = data.get("lockSN");
            String businessUnit = (String) data.get("businessUnit");
            String lockStatus = (String) data.get("lockStatus");
            
            Long lockSN = null;
            if (lockSNObj instanceof Integer) {
                lockSN = ((Integer) lockSNObj).longValue();
            } else if (lockSNObj instanceof Long) {
                lockSN = (Long) lockSNObj;
            }
            
            if (lockSN != null) {
                String topic = String.format("/topics/%s%d%s", moduleCode, lockSN, businessUnit);
                messagingTemplate.convertAndSend(topic, lockStatus);
                
                logger.info("Forwarded lock notification from Redis to WebSocket: {}/{}/{} - Status: {}", 
                           moduleCode, lockSN, businessUnit, lockStatus);
            }
            
        } catch (Exception e) {
            logger.error("Failed to handle lock record message from Redis", e);
        }
    }

    public void handleHeartbeatMessage(String message) {
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> data = objectMapper.readValue(message, Map.class);
            
            String sourceNodeId = (String) data.get("nodeId");
            if (nodeId.equals(sourceNodeId)) {
                return;
            }
            
            logger.debug("Received heartbeat from node: {}", sourceNodeId);
            
        } catch (Exception e) {
            logger.error("Failed to handle heartbeat message from Redis", e);
        }
    }

    public void handleConnectionMessage(String message) {
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> data = objectMapper.readValue(message, Map.class);
            
            String sourceNodeId = (String) data.get("nodeId");
            if (nodeId.equals(sourceNodeId)) {
                return;
            }
            
            String eventType = (String) data.get("eventType");
            String connectionId = (String) data.get("connectionId");
            String userId = (String) data.get("userId");
            
            logger.info("Received connection event from node {}: {} - User: {}, Connection: {}", 
                       sourceNodeId, eventType, userId, connectionId);
            
        } catch (Exception e) {
            logger.error("Failed to handle connection message from Redis", e);
        }
    }

    private String generateMessageId(String moduleCode, Long lockSN, String businessUnit, String lockStatus) {
        return String.format("%s_%d_%s_%s_%d", moduleCode, lockSN, businessUnit, lockStatus, System.currentTimeMillis());
    }

    private boolean isDuplicateMessage(String messageId) {
        if (messageId == null) {
            return false;
        }
        
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime lastSeen = messageDeduplicationCache.get(messageId);
        
        if (lastSeen != null && lastSeen.isAfter(now.minusMinutes(5))) {
            return true;
        }
        
        messageDeduplicationCache.put(messageId, now);
        
        messageDeduplicationCache.entrySet().removeIf(entry -> 
            entry.getValue().isBefore(now.minusMinutes(10)));
        
        return false;
    }
}