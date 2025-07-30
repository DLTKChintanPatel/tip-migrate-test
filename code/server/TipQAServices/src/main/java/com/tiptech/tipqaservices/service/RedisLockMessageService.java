package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.MessageListener;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RedisLockMessageService implements MessageListener {

    private static final Logger logger = LogManager.getLogger(RedisLockMessageService.class);
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer redisMessageListenerContainer;
    
    @Autowired(required = false)
    private SimpMessagingTemplate messagingTemplate;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Map<String, String> localLockCache = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        redisMessageListenerContainer.addMessageListener(this, new ChannelTopic(LOCK_RECORD_CHANNEL));
        logger.info("Redis lock message service initialized and subscribed to channel: {}", LOCK_RECORD_CHANNEL);
    }

    @Override
    public void onMessage(org.springframework.data.redis.connection.Message message, byte[] pattern) {
        try {
            String messageBody = new String(message.getBody());
            String channel = new String(message.getChannel());
            
            logger.debug("Received Redis message on channel {}: {}", channel, messageBody);
            
            if (LOCK_RECORD_CHANNEL.equals(channel)) {
                handleLockMessage(messageBody);
            }
        } catch (Exception e) {
            logger.error("Error processing Redis message", e);
        }
    }

    private void handleLockMessage(String messageBody) {
        try {
            LockMessage lockMessage = objectMapper.readValue(messageBody, LockMessage.class);
            
            switch (lockMessage.getAction()) {
                case "LOCK":
                    handleLockAcquired(lockMessage);
                    break;
                case "UNLOCK":
                    handleLockReleased(lockMessage);
                    break;
                case "REFRESH":
                    handleLockRefresh(lockMessage);
                    break;
                default:
                    logger.warn("Unknown lock action: {}", lockMessage.getAction());
            }
        } catch (JsonProcessingException e) {
            logger.error("Error parsing lock message: {}", messageBody, e);
        }
    }

    private void handleLockAcquired(LockMessage lockMessage) {
        String recordId = lockMessage.getRecordId();
        String userId = lockMessage.getUserId();
        
        logger.info("Record {} locked by user {}", recordId, userId);
        
        localLockCache.put(recordId, userId);
        
        if (messagingTemplate != null) {
            try {
                messagingTemplate.convertAndSend("/topics/record-locks", lockMessage);
                logger.debug("Sent WebSocket notification for record lock: {}", recordId);
            } catch (Exception e) {
                logger.error("Error sending WebSocket notification for lock", e);
            }
        }
    }

    private void handleLockReleased(LockMessage lockMessage) {
        String recordId = lockMessage.getRecordId();
        String userId = lockMessage.getUserId();
        
        logger.info("Record {} unlocked by user {}", recordId, userId);
        
        localLockCache.remove(recordId);
        
        if (messagingTemplate != null) {
            try {
                messagingTemplate.convertAndSend("/topics/record-locks", lockMessage);
                logger.debug("Sent WebSocket notification for record unlock: {}", recordId);
            } catch (Exception e) {
                logger.error("Error sending WebSocket notification for unlock", e);
            }
        }
    }

    private void handleLockRefresh(LockMessage lockMessage) {
        String recordId = lockMessage.getRecordId();
        String userId = lockMessage.getUserId();
        
        logger.debug("Record {} lock refreshed by user {}", recordId, userId);
        
        localLockCache.put(recordId, userId);
    }

    public void publishLockAcquired(String recordId, String userId, String sessionId) {
        publishLockMessage("LOCK", recordId, userId, sessionId);
    }

    public void publishLockReleased(String recordId, String userId, String sessionId) {
        publishLockMessage("UNLOCK", recordId, userId, sessionId);
        localLockCache.remove(recordId);
    }

    public void publishLockRefresh(String recordId, String userId, String sessionId) {
        publishLockMessage("REFRESH", recordId, userId, sessionId);
    }

    private void publishLockMessage(String action, String recordId, String userId, String sessionId) {
        try {
            LockMessage lockMessage = new LockMessage();
            lockMessage.setAction(action);
            lockMessage.setRecordId(recordId);
            lockMessage.setUserId(userId);
            lockMessage.setSessionId(sessionId);
            lockMessage.setTimestamp(System.currentTimeMillis());
            lockMessage.setServerId(getServerId());

            String messageJson = objectMapper.writeValueAsString(lockMessage);
            redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, messageJson);
            
            logger.info("Published {} message for record {} by user {}", action, recordId, userId);
        } catch (JsonProcessingException e) {
            logger.error("Error publishing lock message", e);
        }
    }

    public boolean isRecordLocked(String recordId) {
        return localLockCache.containsKey(recordId);
    }

    public String getRecordLocker(String recordId) {
        return localLockCache.get(recordId);
    }

    public Map<String, String> getAllLocks() {
        return new ConcurrentHashMap<>(localLockCache);
    }

    private String getServerId() {
        return System.getProperty("server.id", "unknown-server");
    }

    public static class LockMessage {
        private String action;
        private String recordId;
        private String userId;
        private String sessionId;
        private long timestamp;
        private String serverId;

        public String getAction() {
            return action;
        }

        public void setAction(String action) {
            this.action = action;
        }

        public String getRecordId() {
            return recordId;
        }

        public void setRecordId(String recordId) {
            this.recordId = recordId;
        }

        public String getUserId() {
            return userId;
        }

        public void setUserId(String userId) {
            this.userId = userId;
        }

        public String getSessionId() {
            return sessionId;
        }

        public void setSessionId(String sessionId) {
            this.sessionId = sessionId;
        }

        public long getTimestamp() {
            return timestamp;
        }

        public void setTimestamp(long timestamp) {
            this.timestamp = timestamp;
        }

        public String getServerId() {
            return serverId;
        }

        public void setServerId(String serverId) {
            this.serverId = serverId;
        }
    }
}