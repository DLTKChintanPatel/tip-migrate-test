// LINT_TAG F3A9B7C2D8E5F1A4B6C9D3E7F0A5B8C1D4E9F2A7B0C5D8E1F6A3B9C4D7E2F8A1
/*
 * Redis-Enhanced Push Notification Service
 * Integrates Redis Pub/Sub messaging with fallback to existing database-backed system
 * for high-performance record locking synchronization across multiple servers
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.MessageJobDAO;
import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationListener;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.sql.SQLException;
import java.time.Instant;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;

@Service("RedisEnhancedPushNotificationService")
public class RedisEnhancedPushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    
    private static final Logger logger = LogManager.getLogger(RedisEnhancedPushNotificationService.class);
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    private static final String REDIS_MESSAGE_PREFIX = "tip:msg:";
    
    private final SimpMessagingTemplate messagingTemplate;
    private final RedisTemplate<String, String> redisTemplate;
    private final RedisHealthService redisHealthService;
    private final RedisMessageListenerContainer messageListenerContainer;
    private final ServiceRegistryDAO serviceRegistryDAO;
    private final MessageJobDAO messageJobDAO;
    private final ObjectMapper objectMapper;
    
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final AtomicLong redisMessagesSent = new AtomicLong(0);
    private final AtomicLong fallbackMessagesSent = new AtomicLong(0);
    private final AtomicLong redisMessagesReceived = new AtomicLong(0);
    
    @Autowired
    public RedisEnhancedPushNotificationService(
            SimpMessagingTemplate messagingTemplate,
            @Qualifier("stringRedisTemplate") RedisTemplate<String, String> redisTemplate,
            RedisHealthService redisHealthService,
            RedisMessageListenerContainer messageListenerContainer,
            ServiceRegistryDAO serviceRegistryDAO,
            MessageJobDAO messageJobDAO
    ) {
        this.messagingTemplate = messagingTemplate;
        this.redisTemplate = redisTemplate;
        this.redisHealthService = redisHealthService;
        this.messageListenerContainer = messageListenerContainer;
        this.serviceRegistryDAO = serviceRegistryDAO;
        this.messageJobDAO = messageJobDAO;
        this.objectMapper = new ObjectMapper();
    }
    
    @PostConstruct
    public void initialize() {
        setupRedisSubscription();
        logger.info("Redis-enhanced push notification service initialized");
    }
    
    private void setupRedisSubscription() {
        ChannelTopic lockRecordTopic = new ChannelTopic(LOCK_RECORD_CHANNEL);
        
        messageListenerContainer.addMessageListener((message, pattern) -> {
            try {
                String channel = new String(message.getChannel());
                String messageBody = new String(message.getBody());
                
                redisMessagesReceived.incrementAndGet();
                
                logger.debug("Received Redis message on channel '{}': {}", channel, messageBody);
                
                LockRecordMessage lockMessage = objectMapper.readValue(messageBody, LockRecordMessage.class);
                
                if (!isLocalMessage(lockMessage)) {
                    String topic = lockMessage.getModuleCode() + lockMessage.getLockSN() + lockMessage.getBusinessUnit();
                    messagingTemplate.convertAndSend(String.format("/topics/%s", topic), lockMessage.getLockStatus());
                    
                    logger.debug("Forwarded Redis message to WebSocket topic: /topics/{}", topic);
                }
                
            } catch (Exception e) {
                logger.error("Error processing Redis message: {}", e.getMessage(), e);
            }
        }, lockRecordTopic);
        
        logger.info("Subscribed to Redis channel: {}", LOCK_RECORD_CHANNEL);
    }
    
    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
        logger.debug("WebSocket broker availability changed: {}", event.isBrokerAvailable());
    }
    
    public void publishLockRecordUpdate(String moduleCode, Long lockSN, String businessUnit, 
                                       RecordLockStatusDTO lockStatus, String nodeId) {
        try {
            LockRecordMessage message = new LockRecordMessage(
                moduleCode, lockSN, businessUnit, 
                objectMapper.writeValueAsString(lockStatus), 
                nodeId, Instant.now().toEpochMilli()
            );
            
            if (redisHealthService.isRedisAvailable()) {
                publishViaRedis(message);
            } else {
                publishViaFallback(moduleCode, lockSN, businessUnit, lockStatus);
            }
            
        } catch (Exception e) {
            logger.error("Failed to publish lock record update: {}", e.getMessage(), e);
            
            try {
                publishViaFallback(moduleCode, lockSN, businessUnit, lockStatus);
            } catch (SQLException fallbackError) {
                logger.error("Fallback messaging also failed: {}", fallbackError.getMessage(), fallbackError);
            }
        }
    }
    
    private void publishViaRedis(LockRecordMessage message) throws Exception {
        String messageJson = objectMapper.writeValueAsString(message);
        redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, messageJson);
        redisMessagesSent.incrementAndGet();
        
        logger.debug("Published message to Redis channel '{}': {}", LOCK_RECORD_CHANNEL, messageJson);
        
        String topic = message.getModuleCode() + message.getLockSN() + message.getBusinessUnit();
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message.getLockStatus());
    }
    
    private void publishViaFallback(String moduleCode, Long lockSN, String businessUnit, 
                                   RecordLockStatusDTO lockStatus) throws SQLException {
        String topic = moduleCode + lockSN + businessUnit;
        String message = objectMapper.writeValueAsString(lockStatus);
        
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
        
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());
        for (ServiceRegistry node : nodes) {
            MessageJob job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
        
        fallbackMessagesSent.incrementAndGet();
        logger.debug("Published message via fallback system to topic: {}", topic);
    }
    
    private boolean isLocalMessage(LockRecordMessage message) {
        return NodeStatus.getNodeId().equals(message.getNodeId());
    }
    
    public void publish(String topic, String message) throws SQLException {
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
        
        if (redisHealthService.isRedisAvailable()) {
            try {
                GenericMessage genericMessage = new GenericMessage(topic, message, NodeStatus.getNodeId(), 
                                                                  Instant.now().toEpochMilli());
                String messageJson = objectMapper.writeValueAsString(genericMessage);
                redisTemplate.convertAndSend("tip:generic", messageJson);
                redisMessagesSent.incrementAndGet();
            } catch (Exception e) {
                logger.warn("Failed to publish generic message to Redis, using fallback: {}", e.getMessage());
                publishGenericViaFallback(topic, message);
            }
        } else {
            publishGenericViaFallback(topic, message);
        }
    }
    
    private void publishGenericViaFallback(String topic, String message) throws SQLException {
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());
        for (ServiceRegistry node : nodes) {
            MessageJob job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
        fallbackMessagesSent.incrementAndGet();
    }
    
    public void publish(MessageJob job) {
        messagingTemplate.convertAndSend(String.format("/topics/%s", job.getTopic()), job.getMessage());
    }
    
    public void publish(String topic, Object message) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        publish(topic, mapper.writeValueAsString(message));
    }
    
    public MessageStatistics getStatistics() {
        return new MessageStatistics(
            redisMessagesSent.get(),
            fallbackMessagesSent.get(),
            redisMessagesReceived.get(),
            redisHealthService.isRedisAvailable()
        );
    }
    
    public static class LockRecordMessage {
        private String moduleCode;
        private Long lockSN;
        private String businessUnit;
        private String lockStatus;
        private String nodeId;
        private long timestamp;
        
        public LockRecordMessage() {}
        
        public LockRecordMessage(String moduleCode, Long lockSN, String businessUnit, 
                               String lockStatus, String nodeId, long timestamp) {
            this.moduleCode = moduleCode;
            this.lockSN = lockSN;
            this.businessUnit = businessUnit;
            this.lockStatus = lockStatus;
            this.nodeId = nodeId;
            this.timestamp = timestamp;
        }
        
        public String getModuleCode() { return moduleCode; }
        public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }
        
        public Long getLockSN() { return lockSN; }
        public void setLockSN(Long lockSN) { this.lockSN = lockSN; }
        
        public String getBusinessUnit() { return businessUnit; }
        public void setBusinessUnit(String businessUnit) { this.businessUnit = businessUnit; }
        
        public String getLockStatus() { return lockStatus; }
        public void setLockStatus(String lockStatus) { this.lockStatus = lockStatus; }
        
        public String getNodeId() { return nodeId; }
        public void setNodeId(String nodeId) { this.nodeId = nodeId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }
    
    public static class GenericMessage {
        private String topic;
        private String message;
        private String nodeId;
        private long timestamp;
        
        public GenericMessage() {}
        
        public GenericMessage(String topic, String message, String nodeId, long timestamp) {
            this.topic = topic;
            this.message = message;
            this.nodeId = nodeId;
            this.timestamp = timestamp;
        }
        
        public String getTopic() { return topic; }
        public void setTopic(String topic) { this.topic = topic; }
        
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        
        public String getNodeId() { return nodeId; }
        public void setNodeId(String nodeId) { this.nodeId = nodeId; }
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }
    
    public static class MessageStatistics {
        private final long redisMessagesSent;
        private final long fallbackMessagesSent;
        private final long redisMessagesReceived;
        private final boolean redisAvailable;
        
        public MessageStatistics(long redisMessagesSent, long fallbackMessagesSent, 
                               long redisMessagesReceived, boolean redisAvailable) {
            this.redisMessagesSent = redisMessagesSent;
            this.fallbackMessagesSent = fallbackMessagesSent;
            this.redisMessagesReceived = redisMessagesReceived;
            this.redisAvailable = redisAvailable;
        }
        
        public long getRedisMessagesSent() { return redisMessagesSent; }
        public long getFallbackMessagesSent() { return fallbackMessagesSent; }
        public long getRedisMessagesReceived() { return redisMessagesReceived; }
        public boolean isRedisAvailable() { return redisAvailable; }
        public long getTotalMessagesSent() { return redisMessagesSent + fallbackMessagesSent; }
        
        @Override
        public String toString() {
            return String.format("MessageStats{redis: %d sent/%d received, fallback: %d sent, redisAvailable: %s}", 
                               redisMessagesSent, redisMessagesReceived, fallbackMessagesSent, redisAvailable);
        }
    }
}