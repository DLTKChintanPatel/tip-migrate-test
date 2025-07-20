package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import javax.annotation.PostConstruct;

@Service
public class LockNotificationSubscriber {

    private static final Logger logger = LogManager.getLogger(LockNotificationSubscriber.class);

    @Autowired
    private PushNotificationService pushNotificationService;


    // Note: RabbitListener will be configured dynamically through the DynamicRabbitMQSubscriptionListener
    // This method will be called programmatically rather than through annotation-based listeners
    public void onMessage(RecordLockStatusDTO lockMessage, String routingKey) {
        try {
            logger.info("Received lock notification from routing key {}: {}", routingKey, lockMessage);
            System.out.print("Received lock notification: " + lockMessage);
            // Process the lock notification
            pushNotificationService.publish(routingKey, lockMessage);
            
        } catch (Exception e) {
            logger.error("Error processing lock notification message: {}", lockMessage, e);
        }
    }
}