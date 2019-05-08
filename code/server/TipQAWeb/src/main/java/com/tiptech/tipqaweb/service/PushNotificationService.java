// LINT_TAG 42D231F5F8A7911AC90AD5C9EDA4DB89A25F4054B865145FD5CE7FEA748A5633
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.broker.BrokerAvailabilityEvent;
import org.springframework.stereotype.Service;

import java.util.concurrent.atomic.AtomicBoolean;

@Service(value = "PushNotificationService")
public class PushNotificationService implements ApplicationListener<BrokerAvailabilityEvent> {
    private final SimpMessagingTemplate messagingTemplate;
    private final AtomicBoolean brokerAvailable = new AtomicBoolean();

    @Autowired
    public PushNotificationService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @Override
    public void onApplicationEvent(BrokerAvailabilityEvent event) {
        this.brokerAvailable.set(event.isBrokerAvailable());
    }

    public void publish(String topic, String message) {
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", topic), message);
    }

    public void publish(String topic, Object message) throws JsonProcessingException {
        ObjectMapper mapper = new ObjectMapper();
        this.messagingTemplate.convertAndSend(String.format("/topics/%s", topic), mapper.writeValueAsString(message));
    }
}
