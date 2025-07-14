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

@Service
public class LockNotificationPublisher {

    private static final Logger logger = LogManager.getLogger(LockNotificationPublisher.class);
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    public void publishLockEvent(String topic, RecordLockStatusDTO statusDto) {
        if (!redisEnabled || redisTemplate == null) {
            logger.debug("Redis is disabled or not available, skipping lock event publication");
            return;
        }

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.configure(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS, false);
            String jsonMessage = objectMapper.writeValueAsString(statusDto);
            redisTemplate.convertAndSend(topic, jsonMessage);
            logger.debug("Published lock event to topic: {} with status: {}", topic, statusDto);
        } catch (Exception e) {
            logger.error("Failed to publish lock event to topic: {} with status: {}", topic, statusDto, e);
        }
    }
}