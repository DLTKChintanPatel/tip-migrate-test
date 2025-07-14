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
    
    private static final String LOCK_CHANNEL = "lock-record";

    @Autowired(required = false)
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

    public void publishLockEvent(String eventType, long lockSN, String moduleCode, String loginId, String businessUnit) {
        publishLockEvent(eventType, lockSN, moduleCode, loginId, businessUnit, null);
    }

    public void publishLockEvent(String eventType, long lockSN, String moduleCode, String loginId, String businessUnit, String lockValue) {
        if (!redisEnabled || redisTemplate == null) {
            logger.debug("Redis is disabled or not available, skipping lock event publication");
            return;
        }

        try {
            LockNotificationMessage message = new LockNotificationMessage();
            message.setEventType(eventType);
            message.setLockSN(lockSN);
            message.setModuleCode(moduleCode);
            message.setLoginId(loginId);
            message.setBusinessUnit(businessUnit);
            message.setLockValue(lockValue);
            message.setTimestamp(System.currentTimeMillis());

            redisTemplate.convertAndSend(LOCK_CHANNEL, message);
            logger.debug("Published lock event: {} for lockSN: {}, moduleCode: {}, loginId: {}", 
                        eventType, lockSN, moduleCode, loginId);
        } catch (Exception e) {
            logger.error("Failed to publish lock event: {} for lockSN: {}, moduleCode: {}, loginId: {}", 
                        eventType, lockSN, moduleCode, loginId, e);
        }
    }

    public static class LockNotificationMessage {
        private String eventType;
        private long lockSN;
        private String moduleCode;
        private String loginId;
        private String businessUnit;
        private String lockValue;
        private long timestamp;

        public String getEventType() {
            return eventType;
        }

        public void setEventType(String eventType) {
            this.eventType = eventType;
        }

        public long getLockSN() {
            return lockSN;
        }

        public void setLockSN(long lockSN) {
            this.lockSN = lockSN;
        }

        public String getModuleCode() {
            return moduleCode;
        }

        public void setModuleCode(String moduleCode) {
            this.moduleCode = moduleCode;
        }

        public String getLoginId() {
            return loginId;
        }

        public void setLoginId(String loginId) {
            this.loginId = loginId;
        }

        public String getBusinessUnit() {
            return businessUnit;
        }

        public void setBusinessUnit(String businessUnit) {
            this.businessUnit = businessUnit;
        }

        public String getLockValue() {
            return lockValue;
        }

        public void setLockValue(String lockValue) {
            this.lockValue = lockValue;
        }

        public long getTimestamp() {
            return timestamp;
        }

        public void setTimestamp(long timestamp) {
            this.timestamp = timestamp;
        }

        @Override
        public String toString() {
            return "LockNotificationMessage{" +
                    "eventType='" + eventType + '\'' +
                    ", lockSN=" + lockSN +
                    ", moduleCode='" + moduleCode + '\'' +
                    ", loginId='" + loginId + '\'' +
                    ", businessUnit='" + businessUnit + '\'' +
                    ", lockValue='" + lockValue + '\'' +
                    ", timestamp=" + timestamp +
                    '}';
        }
    }
}