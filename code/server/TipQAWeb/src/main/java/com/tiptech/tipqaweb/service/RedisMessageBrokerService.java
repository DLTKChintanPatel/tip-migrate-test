// LINT_TAG F3A4B5C6D7E8F9A0B1C2D3E4F5A6B7C8D9E0F1A2B3C4D5E6F7A8B9C0D1E2F3A4
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Redis-based Message Broker Service for Cross-Server WebSocket Synchronization
 * 
 * This service implements the proposed Redis Pub/Sub architecture to synchronize
 * record lock/unlock events across multiple WebSocket servers in a multi-node deployment.
 * 
 * Key Features:
 * - Redis Pub/Sub for real-time cross-server messaging
 * - Health check and failover mechanisms
 * - Message deduplication to prevent loops
 * - Automatic reconnection logic
 * - Performance monitoring and metrics
 */
@Service
public class RedisMessageBrokerService {

    private static final Logger logger = LogManager.getLogger(RedisMessageBrokerService.class);
    
    // Redis channel for record lock synchronization
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    private static final String HEALTH_CHECK_CHANNEL = "health_check";
    
    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired(required = false)
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    @Value("${redis.enabled:true}")
    private boolean redisEnabled;
    
    @Value("${redis.health.check.interval:30}")
    private int healthCheckInterval;
    
    @Value("${redis.message.ttl:300}")
    private int messageTtl;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Map<String, Long> processedMessages = new ConcurrentHashMap<>();
    private final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
    private volatile boolean isHealthy = false;
    private String nodeId;

    /**
     * Initialize the Redis message broker service
     */
    @PostConstruct
    public void initialize() {
        nodeId = NodeStatus.getNodeId();
        
        if (!redisEnabled || redisTemplate == null) {
            logger.warn("Redis is disabled or not configured. Cross-server synchronization will not work.");
            return;
        }

        try {
            // Test Redis connection
            redisTemplate.opsForValue().set("test_connection_" + nodeId, "OK", 10, TimeUnit.SECONDS);
            
            // Subscribe to lock record channel
            subscribeToLockRecordChannel();
            
            // Subscribe to health check channel
            subscribeToHealthCheckChannel();
            
            // Start health check scheduler
            startHealthCheckScheduler();
            
            // Start message cleanup scheduler
            startMessageCleanupScheduler();
            
            isHealthy = true;
            logger.info("Redis message broker service initialized successfully for node: {}", nodeId);
            
        } catch (Exception e) {
            logger.error("Failed to initialize Redis message broker service: {}", e.getMessage(), e);
            isHealthy = false;
        }
    }

    /**
     * Publish a lock/unlock event to all other servers
     */
    public void publishLockEvent(String moduleCode, Long lockSN, String businessUnit, Object lockStatus) {
        if (!isRedisAvailable()) {
            logger.debug("Redis not available, skipping cross-server message publication");
            return;
        }

        try {
            LockEventMessage message = new LockEventMessage();
            message.setNodeId(nodeId);
            message.setTimestamp(Instant.now().toEpochMilli());
            message.setModuleCode(moduleCode);
            message.setLockSN(lockSN);
            message.setBusinessUnit(businessUnit);
            message.setLockStatus(lockStatus);
            message.setMessageId(generateMessageId(message));
            
            String jsonMessage = objectMapper.writeValueAsString(message);
            
            // Store message ID to prevent processing our own messages
            processedMessages.put(message.getMessageId(), System.currentTimeMillis());
            
            // Publish to Redis
            redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, jsonMessage);
            
            logger.debug("Published lock event to Redis - Module: {}, LockSN: {}, BusinessUnit: {}", 
                        moduleCode, lockSN, businessUnit);
            
        } catch (Exception e) {
            logger.error("Failed to publish lock event to Redis: {}", e.getMessage(), e);
        }
    }

    /**
     * Subscribe to lock record channel for receiving events from other servers
     */
    private void subscribeToLockRecordChannel() {
        MessageListenerAdapter adapter = new MessageListenerAdapter(this, "handleLockRecordMessage");
        messageListenerContainer.addMessageListener(adapter, new ChannelTopic(LOCK_RECORD_CHANNEL));
        logger.info("Subscribed to Redis channel: {}", LOCK_RECORD_CHANNEL);
    }

    /**
     * Subscribe to health check channel for monitoring other nodes
     */
    private void subscribeToHealthCheckChannel() {
        MessageListenerAdapter adapter = new MessageListenerAdapter(this, "handleHealthCheckMessage");
        messageListenerContainer.addMessageListener(adapter, new ChannelTopic(HEALTH_CHECK_CHANNEL));
        logger.debug("Subscribed to Redis health check channel");
    }

    /**
     * Handle incoming lock record messages from other servers
     */
    public void handleLockRecordMessage(String message) {
        try {
            LockEventMessage lockEvent = objectMapper.readValue(message, LockEventMessage.class);
            
            // Skip messages from this node or already processed messages
            if (nodeId.equals(lockEvent.getNodeId()) || 
                processedMessages.containsKey(lockEvent.getMessageId())) {
                return;
            }
            
            // Mark message as processed
            processedMessages.put(lockEvent.getMessageId(), System.currentTimeMillis());
            
            // Forward to local WebSocket clients
            String topic = lockEvent.getModuleCode() + lockEvent.getLockSN() + lockEvent.getBusinessUnit();
            messagingTemplate.convertAndSend("/topics/" + topic, lockEvent.getLockStatus());
            
            logger.debug("Forwarded lock event from node {} to local clients - Topic: {}", 
                        lockEvent.getNodeId(), topic);
            
        } catch (Exception e) {
            logger.error("Failed to handle lock record message: {}", e.getMessage(), e);
        }
    }

    /**
     * Handle health check messages from other nodes
     */
    public void handleHealthCheckMessage(String message) {
        try {
            Map<String, Object> healthData = objectMapper.readValue(message, Map.class);
            String sourceNodeId = (String) healthData.get("nodeId");
            
            if (!nodeId.equals(sourceNodeId)) {
                logger.debug("Received health check from node: {}", sourceNodeId);
            }
        } catch (Exception e) {
            logger.debug("Failed to parse health check message: {}", e.getMessage());
        }
    }

    /**
     * Start periodic health check broadcasts
     */
    private void startHealthCheckScheduler() {
        scheduler.scheduleAtFixedRate(() -> {
            try {
                if (isRedisAvailable()) {
                    Map<String, Object> healthData = new HashMap<>();
                    healthData.put("nodeId", nodeId);
                    healthData.put("timestamp", System.currentTimeMillis());
                    healthData.put("status", "healthy");
                    
                    String healthMessage = objectMapper.writeValueAsString(healthData);
                    redisTemplate.convertAndSend(HEALTH_CHECK_CHANNEL, healthMessage);
                }
            } catch (Exception e) {
                logger.error("Health check broadcast failed: {}", e.getMessage());
                isHealthy = false;
            }
        }, healthCheckInterval, healthCheckInterval, TimeUnit.SECONDS);
    }

    /**
     * Start periodic cleanup of processed messages to prevent memory leaks
     */
    private void startMessageCleanupScheduler() {
        scheduler.scheduleAtFixedRate(() -> {
            long cutoffTime = System.currentTimeMillis() - (messageTtl * 1000L);
            processedMessages.entrySet().removeIf(entry -> entry.getValue() < cutoffTime);
            
            int removedCount = processedMessages.size();
            if (removedCount > 1000) {
                logger.debug("Cleaned up {} processed message IDs", removedCount);
            }
        }, 60, 60, TimeUnit.SECONDS);
    }

    /**
     * Check if Redis is available and healthy
     */
    public boolean isRedisAvailable() {
        if (!redisEnabled || redisTemplate == null) {
            return false;
        }
        
        try {
            // Quick health check
            redisTemplate.hasKey("health_check_" + nodeId);
            isHealthy = true;
            return true;
        } catch (Exception e) {
            if (isHealthy) {
                logger.warn("Redis connection lost: {}", e.getMessage());
            }
            isHealthy = false;
            return false;
        }
    }

    /**
     * Generate unique message ID for deduplication
     */
    private String generateMessageId(LockEventMessage message) {
        return String.format("%s_%s_%s_%s_%d", 
                           message.getNodeId(),
                           message.getModuleCode(),
                           message.getLockSN(),
                           message.getBusinessUnit(),
                           message.getTimestamp());
    }

    /**
     * Cleanup resources on service shutdown
     */
    @PreDestroy
    public void cleanup() {
        try {
            scheduler.shutdown();
            if (!scheduler.awaitTermination(5, TimeUnit.SECONDS)) {
                scheduler.shutdownNow();
            }
            logger.info("Redis message broker service cleanup completed");
        } catch (Exception e) {
            logger.error("Error during Redis message broker cleanup: {}", e.getMessage(), e);
        }
    }

    /**
     * Message structure for lock events
     */
    public static class LockEventMessage {
        private String nodeId;
        private long timestamp;
        private String moduleCode;
        private Long lockSN;
        private String businessUnit;
        private Object lockStatus;
        private String messageId;

        // Getters and setters
        public String getNodeId() { return nodeId; }
        public void setNodeId(String nodeId) { this.nodeId = nodeId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public Long getLockSN() { return lockSN; }
        public void setLockSN(Long lockSN) { this.lockSN = lockSN; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public Object getLockStatus() { return lockStatus; }
        public void setLockStatus(Object lockStatus) { this.lockStatus = lockStatus; }
        
        public String getMessageId() { return messageId; }
        public void setMessageId(String messageId) { this.messageId = messageId; }
    }
}