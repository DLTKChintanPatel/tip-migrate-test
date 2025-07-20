package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import com.tiptech.tipqaweb.config.RabbitMQConfig;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

@Service
public class LockNotificationPublisher {

    private static final Logger logger = LogManager.getLogger(LockNotificationPublisher.class);
    
    @Autowired(required = false)
    private RabbitTemplate rabbitTemplate;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private RabbitMQHealthCheckService rabbitHealthCheckService;


    public void publishLockEvent(String topic, RecordLockStatusDTO statusDto) {
        if (rabbitTemplate != null && rabbitHealthCheckService.isRabbitMQAvailable()) {
            // Use RabbitMQ pub/sub when healthy
            try {
                String routingKey = topic;
                rabbitTemplate.convertAndSend(RabbitMQConfig.LOCK_NOTIFICATION_EXCHANGE, routingKey, statusDto);
                logger.debug("Published lock event to RabbitMQ topic: {} with status: {}", topic, statusDto);
            } catch (Exception e) {
                logger.error("Failed to publish lock event to RabbitMQ topic: {} with status: {}", topic, statusDto, e);
                // Force health check on RabbitMQ failure
                rabbitHealthCheckService.forceHealthCheck();
                // Fallback to direct WebSocket when RabbitMQ fails
                publishDirectWebSocket(topic, statusDto);
            }
        } else {
            // Use direct WebSocket when RabbitMQ is not configured or unhealthy
            String reason = rabbitTemplate == null ? "not configured" : "unhealthy";
            logger.debug("RabbitMQ is {}, using direct WebSocket for topic: {}", reason, topic);
            publishDirectWebSocket(topic, statusDto);
        }
    }

    private void publishDirectWebSocket(String topic, RecordLockStatusDTO statusDto) {
        try {
            pushNotificationService.publish(topic, statusDto);
            logger.debug("Published lock event directly to WebSocket: {} with status: {}", topic, statusDto);
        } catch (Exception e) {
            logger.error("Failed to publish lock event to WebSocket: {} with status: {}", topic, statusDto, e);
        }
    }
}