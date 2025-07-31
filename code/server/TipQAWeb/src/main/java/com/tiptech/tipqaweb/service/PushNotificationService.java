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
    
    @Autowired(required = false)
    private RedisLockNotificationService redisService;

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
        
        if (redisService != null) {
            try {
                String[] parts = topic.split("(?<=\\D)(?=\\d)|(?<=\\d)(?=\\D)");
                if (parts.length >= 3) {
                    String moduleCode = parts[0];
                    Long lockSN = Long.parseLong(parts[1]);
                    String businessUnit = parts[2];
                    redisService.publishLockNotification(moduleCode, lockSN, businessUnit, message, "system", "system");
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        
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
}
