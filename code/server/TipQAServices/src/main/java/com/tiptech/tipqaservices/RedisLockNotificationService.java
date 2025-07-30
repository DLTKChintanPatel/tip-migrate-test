package com.tiptech.tipqaservices;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.GLockRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * Redis-based notification service for lock management across multiple server nodes.
 * Publishes and subscribes to lock events to maintain consistency in distributed deployments.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@Service(value = "RedisLockNotificationService")
public class RedisLockNotificationService {
    
    private static final Logger logger = LoggerFactory.getLogger(RedisLockNotificationService.class);
    
    // Redis channel for lock notifications
    private static final String LOCK_CHANNEL = "tip_lock_events";
    
    // Event types
    private static final String EVENT_LOCK_ACQUIRED = "LOCK_ACQUIRED";
    private static final String EVENT_LOCK_RELEASED = "LOCK_RELEASED";
    private static final String EVENT_LOCK_EXPIRED = "LOCK_EXPIRED";
    private static final String EVENT_LOCK_HEARTBEAT = "LOCK_HEARTBEAT";
    private static final String EVENT_LOCK_FORCE_RELEASED = "LOCK_FORCE_RELEASED";
    private static final String EVENT_SESSION_EXPIRED = "SESSION_EXPIRED";
    
    @Autowired
    private RedisTemplate<String, String> redisTemplate;
    
    @Autowired
    private RedisMessageListenerContainer redisMessageListenerContainer;
    
    @Autowired
    private LockManagementService lockManagementService;
    
    private ObjectMapper objectMapper;
    private ChannelTopic lockTopic;
    
    @PostConstruct
    public void initialize() {
        this.objectMapper = new ObjectMapper();
        this.lockTopic = new ChannelTopic(LOCK_CHANNEL);
        
        // Set up message listener
        MessageListenerAdapter messageListener = new MessageListenerAdapter(this, "onMessage");
        redisMessageListenerContainer.addMessageListener(messageListener, lockTopic);
        
        logger.info("Redis Lock Notification Service initialized on channel: {}", LOCK_CHANNEL);
    }
    
    /**
     * Publish lock acquired event
     */
    public void publishLockAcquired(GLockRecord lock) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_LOCK_ACQUIRED, lock);
            publishEvent(event);
            logger.debug("Published lock acquired event: {}", lock.getLockKey());
        } catch (Exception e) {
            logger.error("Failed to publish lock acquired event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Publish lock released event
     */
    public void publishLockReleased(GLockRecord lock) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_LOCK_RELEASED, lock);
            publishEvent(event);
            logger.debug("Published lock released event: {}", lock.getLockKey());
        } catch (Exception e) {
            logger.error("Failed to publish lock released event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Publish lock expired event
     */
    public void publishLockExpired(GLockRecord lock) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_LOCK_EXPIRED, lock);
            publishEvent(event);
            logger.debug("Published lock expired event: {}", lock.getLockKey());
        } catch (Exception e) {
            logger.error("Failed to publish lock expired event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Publish lock heartbeat event
     */
    public void publishLockHeartbeat(GLockRecord lock) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_LOCK_HEARTBEAT, lock);
            publishEvent(event);
            logger.debug("Published lock heartbeat event: {}", lock.getLockKey());
        } catch (Exception e) {
            logger.error("Failed to publish lock heartbeat event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Publish lock force released event
     */
    public void publishLockForceReleased(GLockRecord lock, String adminUser, String reason) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_LOCK_FORCE_RELEASED, lock);
            event.put("adminUser", adminUser);
            event.put("reason", reason);
            publishEvent(event);
            logger.debug("Published lock force released event: {} by admin: {}", lock.getLockKey(), adminUser);
        } catch (Exception e) {
            logger.error("Failed to publish lock force released event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Publish session expired event
     */
    public void publishLockSessionExpired(GLockRecord lock, String reason) {
        try {
            Map<String, Object> event = createLockEvent(EVENT_SESSION_EXPIRED, lock);
            event.put("reason", reason);
            publishEvent(event);
            logger.debug("Published session expired event for lock: {}", lock.getLockKey());
        } catch (Exception e) {
            logger.error("Failed to publish session expired event for: {}", lock.getLockKey(), e);
        }
    }
    
    /**
     * Handle incoming Redis messages
     */
    public void onMessage(String message, String channel) {
        try {
            logger.debug("Received Redis message on channel {}: {}", channel, message);
            
            @SuppressWarnings("unchecked")
            Map<String, Object> event = objectMapper.readValue(message, Map.class);
            
            String eventType = (String) event.get("eventType");
            String sourceNode = (String) event.get("sourceNode");
            
            // Ignore events from this node to avoid loops
            if (sourceNode != null && sourceNode.equals(getNodeId())) {
                logger.debug("Ignoring event from same node: {}", sourceNode);
                return;
            }
            
            GLockRecord lock = parseGLockRecordFromEvent(event);
            if (lock == null) {
                logger.warn("Failed to parse lock record from event: {}", event);
                return;
            }
            
            handleLockEvent(eventType, lock, event);
            
        } catch (Exception e) {
            logger.error("Error processing Redis message: {}", message, e);
        }
    }
    
    /**
     * Handle different types of lock events
     */
    private void handleLockEvent(String eventType, GLockRecord lock, Map<String, Object> event) {
        switch (eventType) {
            case EVENT_LOCK_ACQUIRED:
                lockManagementService.onLockAcquiredFromRedis(lock);
                logger.debug("Processed lock acquired event from Redis: {}", lock.getLockKey());
                break;
                
            case EVENT_LOCK_RELEASED:
                lockManagementService.onLockReleasedFromRedis(lock);
                logger.debug("Processed lock released event from Redis: {}", lock.getLockKey());
                break;
                
            case EVENT_LOCK_EXPIRED:
                lockManagementService.onLockExpiredFromRedis(lock);
                logger.debug("Processed lock expired event from Redis: {}", lock.getLockKey());
                break;
                
            case EVENT_LOCK_HEARTBEAT:
                lockManagementService.onLockAcquiredFromRedis(lock); // Update cache with latest heartbeat
                logger.debug("Processed lock heartbeat event from Redis: {}", lock.getLockKey());
                break;
                
            case EVENT_LOCK_FORCE_RELEASED:
                lockManagementService.onLockReleasedFromRedis(lock);
                String adminUser = (String) event.get("adminUser");
                String reason = (String) event.get("reason");
                logger.info("Processed lock force released event from Redis: {} by admin: {} for reason: {}", 
                    lock.getLockKey(), adminUser, reason);
                break;
                
            case EVENT_SESSION_EXPIRED:
                lockManagementService.onLockExpiredFromRedis(lock);
                String sessionReason = (String) event.get("reason");
                logger.info("Processed session expired event from Redis: {} for reason: {}", 
                    lock.getLockKey(), sessionReason);
                break;
                
            default:
                logger.warn("Unknown lock event type: {}", eventType);
                break;
        }
    }
    
    /**
     * Create a lock event map
     */
    private Map<String, Object> createLockEvent(String eventType, GLockRecord lock) {
        Map<String, Object> event = new HashMap<>();
        event.put("eventType", eventType);
        event.put("timestamp", new Date());
        event.put("sourceNode", getNodeId());
        
        // Lock details
        event.put("lockPk", lock.getLockPk());
        event.put("moduleCode", lock.getModuleCode());
        event.put("recordSn", lock.getRecordSn());
        event.put("businessUnit", lock.getBusinessUnit());
        event.put("lockStatus", lock.getLockStatus());
        event.put("loginId", lock.getLoginId());
        event.put("sessionId", lock.getSessionId());
        event.put("nodeId", lock.getNodeId());
        event.put("lockTimestamp", lock.getLockTimestamp());
        event.put("lastHeartbeat", lock.getLastHeartbeat());
        event.put("lockTimeoutMinutes", lock.getLockTimeoutMinutes());
        event.put("lockType", lock.getLockType());
        event.put("lockAcquiredCount", lock.getLockAcquiredCount());
        
        return event;
    }
    
    /**
     * Publish event to Redis
     */
    private void publishEvent(Map<String, Object> event) throws JsonProcessingException {
        String eventJson = objectMapper.writeValueAsString(event);
        redisTemplate.convertAndSend(LOCK_CHANNEL, eventJson);
    }
    
    /**
     * Parse GLockRecord from event map
     */
    private GLockRecord parseGLockRecordFromEvent(Map<String, Object> event) {
        try {
            GLockRecord lock = new GLockRecord();
            
            lock.setLockPk(getLongValue(event, "lockPk"));
            lock.setModuleCode((String) event.get("moduleCode"));
            lock.setRecordSn(getLongValue(event, "recordSn"));
            lock.setBusinessUnit((String) event.get("businessUnit"));
            lock.setLockStatus((String) event.get("lockStatus"));
            lock.setLoginId((String) event.get("loginId"));
            lock.setSessionId((String) event.get("sessionId"));
            lock.setNodeId((String) event.get("nodeId"));
            lock.setLockTimestamp(getDateValue(event, "lockTimestamp"));
            lock.setLastHeartbeat(getDateValue(event, "lastHeartbeat"));
            lock.setLockTimeoutMinutes(getIntegerValue(event, "lockTimeoutMinutes"));
            lock.setLockType((String) event.get("lockType"));
            lock.setLockAcquiredCount(getIntegerValue(event, "lockAcquiredCount"));
            
            return lock;
            
        } catch (Exception e) {
            logger.error("Error parsing GLockRecord from event", e);
            return null;
        }
    }
    
    // Helper methods for type conversion
    
    private Long getLongValue(Map<String, Object> map, String key) {
        Object value = map.get(key);
        if (value == null) return null;
        if (value instanceof Long) return (Long) value;
        if (value instanceof Integer) return ((Integer) value).longValue();
        if (value instanceof String) return Long.valueOf((String) value);
        return null;
    }
    
    private Integer getIntegerValue(Map<String, Object> map, String key) {
        Object value = map.get(key);
        if (value == null) return null;
        if (value instanceof Integer) return (Integer) value;
        if (value instanceof Long) return ((Long) value).intValue();
        if (value instanceof String) return Integer.valueOf((String) value);
        return null;
    }
    
    private Date getDateValue(Map<String, Object> map, String key) {
        Object value = map.get(key);
        if (value == null) return null;
        if (value instanceof Date) return (Date) value;
        if (value instanceof Long) return new Date((Long) value);
        if (value instanceof String) {
            try {
                return new Date(Long.parseLong((String) value));
            } catch (NumberFormatException e) {
                return null;
            }
        }
        return null;
    }
    
    private String getNodeId() {
        // This should match the node ID used in LockManagementService
        String hostname = System.getProperty("server.hostname", "unknown");
        String port = System.getProperty("server.port", "8080");
        return hostname + ":" + port;
    }
    
    /**
     * Health check for Redis connectivity
     */
    public boolean isRedisAvailable() {
        try {
            redisTemplate.opsForValue().set("tip_lock_health_check", "ok");
            String result = redisTemplate.opsForValue().get("tip_lock_health_check");
            return "ok".equals(result);
        } catch (Exception e) {
            logger.error("Redis health check failed", e);
            return false;
        }
    }
    
    /**
     * Get Redis connection status
     */
    public String getRedisStatus() {
        try {
            if (isRedisAvailable()) {
                return "Connected";
            } else {
                return "Disconnected";
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
}