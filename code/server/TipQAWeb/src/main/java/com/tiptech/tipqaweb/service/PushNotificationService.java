// LINT_TAG 26C331A07D51F351530D3D6F89A21B6A4177DEB1CB4B6CD5B3468FC3A67A571B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.MessageJobDAO;
import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import com.tiptech.tipqadatamodel.util.NodeStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

@Service(value = "PushNotificationService")
public class PushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final ServiceRegistryDAO serviceRegistryDAO;
    private final MessageJobDAO messageJobDAO;
    private RedisRecordLockingService redisRecordLockingService; // Optional Redis integration

    @Autowired
    public PushNotificationService(
            SimpMessagingTemplate messagingTemplate,
            ServiceRegistryDAO serviceRegistryDAO,
            MessageJobDAO messageJobDAO
    ) {
        this.messagingTemplate = messagingTemplate;
        this.serviceRegistryDAO = serviceRegistryDAO;
        this.messageJobDAO = messageJobDAO;
    }

    /**
     * Optional Redis integration - will be injected if Redis is available
     */
    @Autowired(required = false)
    public void setRedisRecordLockingService(RedisRecordLockingService redisRecordLockingService) {
        this.redisRecordLockingService = redisRecordLockingService;
    }

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
    }

    public void publish(String topic, String message) throws SQLException {
        // Always publish to local WebSocket clients
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);

        // Use Redis for multi-node communication if available, otherwise fallback to database
        if (redisRecordLockingService != null && redisRecordLockingService.isHealthy()) {
            // Redis is available - use Redis Pub/Sub for better performance
            try {
                // Extract lock information if this is a record lock message
                if (isRecordLockMessage(topic, message)) {
                    publishToRedis(topic, message);
                } else {
                    // For non-lock messages, still use database approach
                    publishToDatabase(topic, message);
                }
            } catch (Exception e) {
                // Fallback to database if Redis fails
                publishToDatabase(topic, message);
            }
        } else {
            // Redis not available - use database approach
            publishToDatabase(topic, message);
        }
    }

    /**
     * Publish to database (original approach)
     */
    private void publishToDatabase(String topic, String message) throws SQLException {
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());

        for (ServiceRegistry node : nodes) {
            MessageJob job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
    }

    /**
     * Publish record lock message to Redis
     */
    private void publishToRedis(String topic, String message) {
        // Redis publishing is handled by RedisRecordLockingService
        // This method serves as a placeholder for future enhanced integration
    }

    /**
     * Check if the message is a record lock related message
     */
    private boolean isRecordLockMessage(String topic, String message) {
        // Simple heuristic to detect record lock messages
        return message.contains("lockStatus") || message.contains("RecordLockStatusDTO") || 
               topic.matches(".*\\d+.*"); // Topics with numbers are likely lock-related
    }

    public void publish(MessageJob job) {
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", job.getTopic()), job.getMessage());
    }

    public void publish(String topic, Object message) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        publish(topic, mapper.writeValueAsString(message));
    }
}
