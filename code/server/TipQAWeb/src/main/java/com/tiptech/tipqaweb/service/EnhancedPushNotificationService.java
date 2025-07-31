package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.MessageJobDAO;
import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationListener;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

@Service("EnhancedPushNotificationService")
public class EnhancedPushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    
    private static final Logger logger = LogManager.getLogger(EnhancedPushNotificationService.class);
    private static final String NOTIFICATION_CHANNEL = "push_notifications";
    
    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final ServiceRegistryDAO serviceRegistryDAO;
    private final MessageJobDAO messageJobDAO;
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Value("${notifications.use.redis:true}")
    private boolean useRedis;
    
    @Value("${notifications.fallback.to.database:true}")
    private boolean fallbackToDatabase;

    @Autowired
    public EnhancedPushNotificationService(
            SimpMessagingTemplate messagingTemplate,
            ServiceRegistryDAO serviceRegistryDAO,
            MessageJobDAO messageJobDAO
    ) {
        this.messagingTemplate = messagingTemplate;
        this.serviceRegistryDAO = serviceRegistryDAO;
        this.messageJobDAO = messageJobDAO;
    }

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
        logger.info("WebSocket broker availability changed: {}", event.isBrokerAvailable());
    }

    public void publish(String topic, String message) throws SQLException {
        logger.debug("Publishing message to topic: {}", topic);
        
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
        
        if (useRedis) {
            try {
                NotificationMessage notificationMessage = new NotificationMessage(topic, message, System.currentTimeMillis());
                String messageJson = new ObjectMapper().writeValueAsString(notificationMessage);
                redisTemplate.convertAndSend(NOTIFICATION_CHANNEL, messageJson);
                logger.debug("Message published to Redis channel: {}", NOTIFICATION_CHANNEL);
            } catch (Exception e) {
                logger.warn("Failed to publish to Redis, falling back to database method", e);
                if (fallbackToDatabase) {
                    publishToDatabase(topic, message);
                }
            }
        } else if (fallbackToDatabase) {
            publishToDatabase(topic, message);
        }
    }

    private void publishToDatabase(String topic, String message) throws SQLException {
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());

        for (ServiceRegistry node : nodes) {
            MessageJob job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
        logger.debug("Message published to database for {} sibling nodes", nodes.size());
    }

    public void publish(MessageJob job) {
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", job.getTopic()), job.getMessage());
        logger.debug("Direct message job published to topic: {}", job.getTopic());
    }

    public void publish(String topic, Object message) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        publish(topic, mapper.writeValueAsString(message));
    }

    public void receiveNotificationMessage(String message) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            NotificationMessage notification = mapper.readValue(message, NotificationMessage.class);
            
            messagingTemplate.convertAndSend(
                String.format("/topics/%s", notification.getTopic()), 
                notification.getMessage()
            );
            
            logger.debug("Received and forwarded notification from Redis: topic={}", notification.getTopic());
        } catch (Exception e) {
            logger.error("Error processing notification message from Redis: {}", message, e);
        }
    }

    public static class NotificationMessage {
        private String topic;
        private String message;
        private long timestamp;

        public NotificationMessage() {}

        public NotificationMessage(String topic, String message, long timestamp) {
            this.topic = topic;
            this.message = message;
            this.timestamp = timestamp;
        }

        public String getTopic() { return topic; }
        public void setTopic(String topic) { this.topic = topic; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
    }
}