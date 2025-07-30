package com.tiptech.tipqaservices.redis.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@Service
public class RedisHealthService {
    
    private static final Logger logger = LoggerFactory.getLogger(RedisHealthService.class);
    
    private static final String HEALTH_CHECK_KEY = "redis:health:check";
    private static final String METRICS_KEY_PREFIX = "redis:metrics:";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private RedisConnectionFactory connectionFactory;
    
    @Autowired
    private RedisLockEventService lockEventService;
    
    public RedisHealthStatus getHealthStatus() {
        RedisHealthStatus status = new RedisHealthStatus();
        status.setTimestamp(LocalDateTime.now());
        
        try {
            status.setConnectionStatus(checkConnection());
            status.setPubSubStatus(checkPubSubStatus());
            status.setCacheStatus(checkCacheOperations());
            status.setOverallStatus(determineOverallStatus(status));
            status.setActiveLocks(lockEventService.getActiveLocks().size());
            status.setConnectionPoolMetrics(getConnectionPoolMetrics());
            
        } catch (Exception e) {
            logger.error("Error checking Redis health status", e);
            status.setConnectionStatus(HealthStatus.DOWN);
            status.setPubSubStatus(HealthStatus.DOWN);
            status.setCacheStatus(HealthStatus.DOWN);
            status.setOverallStatus(HealthStatus.DOWN);
            status.setErrorMessage(e.getMessage());
        }
        
        return status;
    }
    
    private HealthStatus checkConnection() {
        try {
            String testKey = HEALTH_CHECK_KEY + ":connection";
            String testValue = "test-" + System.currentTimeMillis();
            
            redisTemplate.opsForValue().set(testKey, testValue, 60, TimeUnit.SECONDS);
            Object retrievedValue = redisTemplate.opsForValue().get(testKey);
            
            if (testValue.equals(retrievedValue)) {
                redisTemplate.delete(testKey);
                return HealthStatus.UP;
            } else {
                return HealthStatus.DOWN;
            }
        } catch (Exception e) {
            logger.warn("Redis connection check failed", e);
            return HealthStatus.DOWN;
        }
    }
    
    private HealthStatus checkPubSubStatus() {
        try {
            return lockEventService.isConnected() ? HealthStatus.UP : HealthStatus.DOWN;
        } catch (Exception e) {
            logger.warn("Redis pub/sub check failed", e);
            return HealthStatus.DOWN;
        }
    }
    
    private HealthStatus checkCacheOperations() {
        try {
            String testKey = HEALTH_CHECK_KEY + ":cache";
            Map<String, Object> testData = new HashMap<>();
            testData.put("timestamp", LocalDateTime.now().toString());
            testData.put("test", "cache-operation");
            
            redisTemplate.opsForHash().putAll(testKey, testData);
            Map<Object, Object> retrievedData = redisTemplate.opsForHash().entries(testKey);
            
            if (retrievedData.containsKey("test") && retrievedData.containsKey("timestamp")) {
                redisTemplate.delete(testKey);
                return HealthStatus.UP;
            } else {
                return HealthStatus.DOWN;
            }
        } catch (Exception e) {
            logger.warn("Redis cache operations check failed", e);
            return HealthStatus.DOWN;
        }
    }
    
    private HealthStatus determineOverallStatus(RedisHealthStatus status) {
        if (status.getConnectionStatus() == HealthStatus.UP &&
            status.getPubSubStatus() == HealthStatus.UP &&
            status.getCacheStatus() == HealthStatus.UP) {
            return HealthStatus.UP;
        } else if (status.getConnectionStatus() == HealthStatus.DOWN) {
            return HealthStatus.DOWN;
        } else {
            return HealthStatus.DEGRADED;
        }
    }
    
    private Map<String, Object> getConnectionPoolMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        try {
            // These would be implementation-specific based on the connection factory
            // For Lettuce, we'd need to access pool statistics differently
            metrics.put("type", "lettuce");
            metrics.put("factory_class", connectionFactory.getClass().getSimpleName());
            metrics.put("status", "active");
            
        } catch (Exception e) {
            logger.debug("Could not retrieve connection pool metrics", e);
            metrics.put("error", "metrics_unavailable");
        }
        
        return metrics;
    }
    
    public void recordMetric(String metricName, Object value) {
        try {
            String key = METRICS_KEY_PREFIX + metricName;
            String timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
            
            Map<String, Object> metricData = new HashMap<>();
            metricData.put("value", value);
            metricData.put("timestamp", timestamp);
            
            redisTemplate.opsForHash().putAll(key, metricData);
            redisTemplate.expire(key, 24, TimeUnit.HOURS);
            
        } catch (Exception e) {
            logger.warn("Failed to record metric: " + metricName, e);
        }
    }
    
    public Map<String, Object> getMetric(String metricName) {
        try {
            String key = METRICS_KEY_PREFIX + metricName;
            return redisTemplate.opsForHash().entries(key);
        } catch (Exception e) {
            logger.warn("Failed to retrieve metric: " + metricName, e);
            return new HashMap<>();
        }
    }
    
    public enum HealthStatus {
        UP, DOWN, DEGRADED
    }
    
    public static class RedisHealthStatus {
        private LocalDateTime timestamp;
        private HealthStatus connectionStatus;
        private HealthStatus pubSubStatus;
        private HealthStatus cacheStatus;
        private HealthStatus overallStatus;
        private int activeLocks;
        private Map<String, Object> connectionPoolMetrics;
        private String errorMessage;
        
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
        
        public HealthStatus getConnectionStatus() { return connectionStatus; }
        public void setConnectionStatus(HealthStatus connectionStatus) { this.connectionStatus = connectionStatus; }
        
        public HealthStatus getPubSubStatus() { return pubSubStatus; }
        public void setPubSubStatus(HealthStatus pubSubStatus) { this.pubSubStatus = pubSubStatus; }
        
        public HealthStatus getCacheStatus() { return cacheStatus; }
        public void setCacheStatus(HealthStatus cacheStatus) { this.cacheStatus = cacheStatus; }
        
        public HealthStatus getOverallStatus() { return overallStatus; }
        public void setOverallStatus(HealthStatus overallStatus) { this.overallStatus = overallStatus; }
        
        public int getActiveLocks() { return activeLocks; }
        public void setActiveLocks(int activeLocks) { this.activeLocks = activeLocks; }
        
        public Map<String, Object> getConnectionPoolMetrics() { return connectionPoolMetrics; }
        public void setConnectionPoolMetrics(Map<String, Object> connectionPoolMetrics) { 
            this.connectionPoolMetrics = connectionPoolMetrics; 
        }
        
        public String getErrorMessage() { return errorMessage; }
        public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    }
}