package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.connection.Message;
import org.springframework.data.redis.connection.MessageListener;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.fasterxml.jackson.databind.ObjectMapper;
import javax.annotation.PostConstruct;

@Service
public class LockNotificationSubscriber implements MessageListener {

    private static final Logger logger = LogManager.getLogger(LockNotificationSubscriber.class);
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Autowired
    private PushNotificationService pushNotificationService;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    private boolean isActive = false;

    @PostConstruct
    public void init() {
        isActive = redisEnabled;
        if (!isActive) {
            logger.info("LockNotificationSubscriber is disabled because redis.enabled=false");
        }
    }

    @Override
    public void onMessage(Message message, byte[] pattern) {
        if (!isActive) {
            logger.debug("LockNotificationSubscriber is inactive, ignoring message");
            return;
        }
        
        try {
            String topic = new String(pattern);
            String messageBody = new String(message.getBody());
            RecordLockStatusDTO lockMessage = objectMapper.readValue(messageBody, RecordLockStatusDTO.class);

            logger.info("Received lock notification: {}", lockMessage);
            System.out.print("Received lock notification: " + lockMessage);
            // Process the lock notification
            pushNotificationService.publish(topic, lockMessage);
            
        } catch (Exception e) {
            logger.error("Error processing lock notification message: {}", new String(message.getBody()), e);
        }
    }
}