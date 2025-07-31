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
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

@Service(value = "PushNotificationService")
public class PushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    private static final Logger logger = LogManager.getLogger(PushNotificationService.class);
    
    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();
    private final ServiceRegistryDAO serviceRegistryDAO;
    private final MessageJobDAO messageJobDAO;
    
    @Autowired(required = false)
    private RedisLockMessageBroker redisLockMessageBroker;
    
    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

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

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
    }

    public void publish(String topic, String message) throws SQLException {
        List<ServiceRegistry> nodes;

        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
        nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());

        for (ServiceRegistry node : nodes) {
            MessageJob job;

            job = new MessageJob(node.getId(), topic, message);
            messageJobDAO.enqueue(job);
        }
    }

    public void publish(MessageJob job) {
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", job.getTopic()), job.getMessage());
    }

    public void publish(String topic, Object message) throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        publish(topic, mapper.writeValueAsString(message));
    }
    
    public void publish(String moduleCode, Long lockSN, String businessUnit, RecordLockStatusDTO lockStatus) throws SQLException {
        String topic = moduleCode + lockSN + businessUnit;
        
        messagingTemplate.convertAndSend(String.format("/topics/%s", topic), lockStatus);
        
        if (redisEnabled && redisLockMessageBroker != null) {
            try {
                redisLockMessageBroker.publishLockEvent(moduleCode, lockSN, businessUnit, lockStatus);
                logger.debug("Published lock event via Redis for topic: {}", topic);
            } catch (Exception e) {
                logger.warn("Failed to publish lock event via Redis, falling back to database queue: {}", e.getMessage());
                fallbackToDatabase(topic, lockStatus);
            }
        } else {
            fallbackToDatabase(topic, lockStatus);
        }
    }
    
    private void fallbackToDatabase(String topic, RecordLockStatusDTO lockStatus) throws SQLException {
        List<ServiceRegistry> nodes = serviceRegistryDAO.getSiblings(NodeStatus.getNodeId());
        
        for (ServiceRegistry node : nodes) {
            try {
                ObjectMapper mapper = new ObjectMapper();
                String message = mapper.writeValueAsString(lockStatus);
                MessageJob job = new MessageJob(node.getId(), topic, message);
                messageJobDAO.enqueue(job);
            } catch (Exception e) {
                logger.error("Failed to enqueue message job for node: {}", node.getId(), e);
            }
        }
    }
    
    public boolean isRedisHealthy() {
        if (redisLockMessageBroker != null) {
            return redisLockMessageBroker.isRedisHealthy();
        }
        return false;
    }
    
    public int getActiveServerCount() {
        if (redisLockMessageBroker != null) {
            return redisLockMessageBroker.getActiveServerCount();
        }
        return 1;
    }
}
