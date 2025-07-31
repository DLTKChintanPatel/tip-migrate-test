package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Redis-based Record Locking Service for TIP Application
 * Handles Redis Pub/Sub for record locking synchronization across multiple server instances
 */
@Service
public class RedisRecordLockingService {

    private static final Logger logger = LogManager.getLogger(RedisRecordLockingService.class);

    private final RedisTemplate<String, String> redisTemplate;
    private final RedisMessageListenerContainer messageListenerContainer;
    private final SimpMessagingTemplate messagingTemplate;
    private final ObjectMapper objectMapper;

    // Configuration properties
    @Value("${tip.redis.pubsub.lock-channel:lock_record}")
    private String lockChannel;

    @Value("${tip.redis.pubsub.health-channel:health_check}")
    private String healthChannel;

    @Value("${tip.redis.pubsub.default-timeout:5000}")
    private long defaultTimeout;

    // Channel topics
    private ChannelTopic lockChannelTopic;
    private ChannelTopic healthChannelTopic;

    // Service state
    private final AtomicBoolean isServiceHealthy = new AtomicBoolean(true);
    private final Map<String, LocalDateTime> lastActivity = new ConcurrentHashMap<>();

    @Autowired
    public RedisRecordLockingService(
            RedisTemplate<String, String> redisTemplate,
            RedisMessageListenerContainer messageListenerContainer,
            SimpMessagingTemplate messagingTemplate) {
        this.redisTemplate = redisTemplate;
        this.messageListenerContainer = messageListenerContainer;
        this.messagingTemplate = messagingTemplate;
        this.objectMapper = new ObjectMapper();
    }

    @PostConstruct
    public void initialize() {
        try {
            logger.info("Initializing Redis Record Locking Service...");

            // Initialize channel topics
            this.lockChannelTopic = new ChannelTopic(lockChannel);
            this.healthChannelTopic = new ChannelTopic(healthChannel);

            // Set up message listeners
            setupMessageListeners();

            // Test Redis connectivity
            testRedisConnectivity();

            logger.info("Redis Record Locking Service initialized successfully");
            isServiceHealthy.set(true);
        } catch (Exception e) {
            logger.error("Failed to initialize Redis Record Locking Service", e);
            isServiceHealthy.set(false);
            throw new RuntimeException("Redis Record Locking Service initialization failed", e);
        }
    }

    /**
     * Set up Redis message listeners for Pub/Sub channels
     */
    private void setupMessageListeners() {
        // Lock channel listener
        MessageListenerAdapter lockListener = new MessageListenerAdapter(this, "handleLockMessage");
        messageListenerContainer.addMessageListener(lockListener, lockChannelTopic);

        // Health check channel listener
        MessageListenerAdapter healthListener = new MessageListenerAdapter(this, "handleHealthMessage");
        messageListenerContainer.addMessageListener(healthListener, healthChannelTopic);

        logger.info("Redis message listeners configured for channels: {} and {}", lockChannel, healthChannel);
    }

    /**
     * Publish record lock/unlock event to Redis Pub/Sub
     */
    public void publishLockEvent(String moduleCode, Long lockSN, String businessUnit, 
                                 RecordLockStatusDTO lockStatus) {
        try {
            if (!isServiceHealthy.get()) {
                logger.warn("Redis service is not healthy, skipping publish");
                return;
            }

            // Create lock event message
            RecordLockEvent lockEvent = new RecordLockEvent(
                moduleCode, lockSN, businessUnit, lockStatus, LocalDateTime.now()
            );

            String message = objectMapper.writeValueAsString(lockEvent);
            String topic = moduleCode + lockSN + businessUnit;

            // Publish to Redis
            redisTemplate.convertAndSend(lockChannelTopic.getTopic(), message);

            // Also publish to local WebSocket (fallback)
            messagingTemplate.convertAndSend(String.format("/topics/%s", topic), 
                                           objectMapper.writeValueAsString(lockStatus));

            lastActivity.put("publish", LocalDateTime.now());
            logger.debug("Published lock event to Redis channel: {} for topic: {}", lockChannel, topic);

        } catch (JsonProcessingException e) {
            logger.error("Failed to serialize lock event message", e);
        } catch (Exception e) {
            logger.error("Failed to publish lock event to Redis", e);
            isServiceHealthy.set(false);
        }
    }

    /**
     * Handle incoming lock messages from Redis Pub/Sub
     */
    public void handleLockMessage(String message) {
        try {
            logger.debug("Received lock message from Redis: {}", message);

            RecordLockEvent lockEvent = objectMapper.readValue(message, RecordLockEvent.class);
            String topic = lockEvent.getModuleCode() + lockEvent.getLockSN() + lockEvent.getBusinessUnit();

            // Forward to local WebSocket clients
            messagingTemplate.convertAndSend(
                String.format("/topics/%s", topic), 
                objectMapper.writeValueAsString(lockEvent.getLockStatus())
            );

            lastActivity.put("receive", LocalDateTime.now());
            logger.debug("Processed lock message for topic: {}", topic);

        } catch (Exception e) {
            logger.error("Failed to handle lock message: {}", message, e);
        }
    }

    /**
     * Handle health check messages
     */
    public void handleHealthMessage(String message) {
        try {
            logger.debug("Received health check message: {}", message);
            lastActivity.put("health", LocalDateTime.now());
        } catch (Exception e) {
            logger.error("Failed to handle health message: {}", message, e);
        }
    }

    /**
     * Publish health check message
     */
    public void publishHealthCheck() {
        try {
            if (!isServiceHealthy.get()) {
                return;
            }

            HealthCheckMessage healthMessage = new HealthCheckMessage(
                System.getProperty("user.name", "unknown"),
                LocalDateTime.now(),
                "TIP Redis Record Locking Service",
                "HEALTHY"
            );

            String message = objectMapper.writeValueAsString(healthMessage);
            redisTemplate.convertAndSend(healthChannelTopic.getTopic(), message);

            lastActivity.put("health_publish", LocalDateTime.now());
            logger.debug("Published health check message to Redis");

        } catch (Exception e) {
            logger.error("Failed to publish health check message", e);
            isServiceHealthy.set(false);
        }
    }

    /**
     * Test Redis connectivity
     */
    private void testRedisConnectivity() {
        try {
            redisTemplate.opsForValue().set("tip:redis:test", "connection_test");
            String result = redisTemplate.opsForValue().get("tip:redis:test");
            
            if ("connection_test".equals(result)) {
                logger.info("Redis connectivity test passed");
                redisTemplate.delete("tip:redis:test");
            } else {
                throw new RuntimeException("Redis connectivity test failed - unexpected result: " + result);
            }
        } catch (Exception e) {
            logger.error("Redis connectivity test failed", e);
            throw e;
        }
    }

    /**
     * Get service health status
     */
    public boolean isHealthy() {
        return isServiceHealthy.get();
    }

    /**
     * Get last activity timestamps
     */
    public Map<String, LocalDateTime> getLastActivity() {
        return new ConcurrentHashMap<>(lastActivity);
    }

    /**
     * Perform health check
     */
    public HealthCheckResult performHealthCheck() {
        try {
            // Test Redis connection
            testRedisConnectivity();
            
            // Check recent activity
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime lastPublish = lastActivity.get("publish");
            LocalDateTime lastReceive = lastActivity.get("receive");
            
            boolean recentActivity = (lastPublish != null && lastPublish.isAfter(now.minusMinutes(5))) ||
                                   (lastReceive != null && lastReceive.isAfter(now.minusMinutes(5)));

            HealthCheckResult result = new HealthCheckResult(
                true,
                "Redis Record Locking Service is healthy",
                now.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME),
                recentActivity ? "ACTIVE" : "IDLE"
            );

            isServiceHealthy.set(true);
            return result;

        } catch (Exception e) {
            logger.error("Health check failed", e);
            isServiceHealthy.set(false);
            return new HealthCheckResult(
                false,
                "Redis Record Locking Service health check failed: " + e.getMessage(),
                LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME),
                "ERROR"
            );
        }
    }

    @PreDestroy
    public void cleanup() {
        logger.info("Shutting down Redis Record Locking Service...");
        isServiceHealthy.set(false);
        lastActivity.clear();
        logger.info("Redis Record Locking Service shutdown completed");
    }

    /**
     * Record Lock Event class for Redis messages
     */
    public static class RecordLockEvent {
        private String moduleCode;
        private Long lockSN;
        private String businessUnit;
        private RecordLockStatusDTO lockStatus;
        private LocalDateTime timestamp;

        public RecordLockEvent() {}

        public RecordLockEvent(String moduleCode, Long lockSN, String businessUnit, 
                              RecordLockStatusDTO lockStatus, LocalDateTime timestamp) {
            this.moduleCode = moduleCode;
            this.lockSN = lockSN;
            this.businessUnit = businessUnit;
            this.lockStatus = lockStatus;
            this.timestamp = timestamp;
        }

        // Getters and setters
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }

        public Long getLockSN() { return lockSN; }
        public void setLockSN(Long lockSN) { this.lockSN = lockSN; }

        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }

        public RecordLockStatusDTO getLockStatus() { return lockStatus; }
        public void setLockStatus(RecordLockStatusDTO lockStatus) { this.lockStatus = lockStatus; }

        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }

    /**
     * Health Check Message class
     */
    public static class HealthCheckMessage {
        private String nodeId;
        private LocalDateTime timestamp;
        private String serviceName;
        private String status;

        public HealthCheckMessage() {}

        public HealthCheckMessage(String nodeId, LocalDateTime timestamp, String serviceName, String status) {
            this.nodeId = nodeId;
            this.timestamp = timestamp;
            this.serviceName = serviceName;
            this.status = status;
        }

        // Getters and setters
        public String getNodeId() { return nodeId; }
        public void setNodeId(String nodeId) { this.nodeId = nodeId; }

        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

        public String getServiceName() { return serviceName; }
        public void setServiceName(String serviceName) { this.serviceName = serviceName; }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    /**
     * Health Check Result class
     */
    public static class HealthCheckResult {
        private boolean healthy;
        private String message;
        private String timestamp;
        private String status;

        public HealthCheckResult() {}

        public HealthCheckResult(boolean healthy, String message, String timestamp, String status) {
            this.healthy = healthy;
            this.message = message;
            this.timestamp = timestamp;
            this.status = status;
        }

        // Getters and setters
        public boolean isHealthy() { return healthy; }
        public void setHealthy(boolean healthy) { this.healthy = healthy; }

        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }

        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}