package com.tiptech.tipqaweb.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.springframework.messaging.simp.SimpMessagingTemplate;

@Service
public class LockNotificationPublisher {

    private static final Logger logger = LogManager.getLogger(LockNotificationPublisher.class);
    
    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private PushNotificationService pushNotificationService;

    @Autowired
    private RedisHealthCheckService redisHealthCheckService;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    public void publishLockEvent(String topic, RecordLockStatusDTO statusDto) {
        if (redisEnabled && redisTemplate != null && redisHealthCheckService.isRedisAvailable()) {
            // Use Redis pub/sub when enabled and healthy
            try {
                ObjectMapper objectMapper = new ObjectMapper();
                objectMapper.configure(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS, false);
                String jsonMessage = objectMapper.writeValueAsString(statusDto);
                redisTemplate.convertAndSend(topic, jsonMessage);
                logger.debug("Published lock event to Redis topic: {} with status: {}", topic, statusDto);
            } catch (Exception e) {
                logger.error("Failed to publish lock event to Redis topic: {} with status: {}", topic, statusDto, e);
                // Force health check on Redis failure
                redisHealthCheckService.forceHealthCheck();
                // Fallback to direct WebSocket when Redis fails
                publishDirectWebSocket(topic, statusDto);
            }
        } else {
            // Use direct WebSocket when Redis is disabled or unhealthy
            String reason = !redisEnabled ? "disabled" : 
                          redisTemplate == null ? "not configured" : "unhealthy";
            logger.debug("Redis is {}, using direct WebSocket for topic: {}", reason, topic);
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