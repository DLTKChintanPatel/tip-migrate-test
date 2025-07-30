package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.PushNotificationService;
import com.tiptech.tipqaweb.service.RedisLockMessageBroker;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

@RestController
public class RedisHealthController {
    
    private static final Logger logger = LogManager.getLogger(RedisHealthController.class);
    
    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired(required = false)
    private RedisLockMessageBroker redisLockMessageBroker;
    
    @Autowired
    private PushNotificationService pushNotificationService;
    
    @RequestMapping(value = "/api/redis/health", method = RequestMethod.GET)
    public @ResponseBody Map<String, Object> getRedisHealth() {
        Map<String, Object> healthStatus = new HashMap<>();
        
        try {
            if (redisTemplate == null) {
                healthStatus.put("status", "DISABLED");
                healthStatus.put("message", "Redis is not configured");
                return healthStatus;
            }
            
            long startTime = System.currentTimeMillis();
            
            String pingResult = redisTemplate.getConnectionFactory().getConnection().ping();
            
            long responseTime = System.currentTimeMillis() - startTime;
            
            healthStatus.put("status", "UP");
            healthStatus.put("ping", pingResult);
            healthStatus.put("responseTimeMs", responseTime);
            
            if (redisLockMessageBroker != null) {
                healthStatus.put("activeServers", redisLockMessageBroker.getActiveServerCount());
                healthStatus.put("lockBrokerHealthy", redisLockMessageBroker.isRedisHealthy());
            }
            
            Map<String, Object> connectionInfo = new HashMap<>();
            connectionInfo.put("maxConnections", getMaxConnections());
            connectionInfo.put("activeConnections", getActiveConnections());
            healthStatus.put("connectionPool", connectionInfo);
            
            logger.debug("Redis health check completed successfully in {}ms", responseTime);
            
        } catch (Exception e) {
            healthStatus.put("status", "DOWN");
            healthStatus.put("error", e.getMessage());
            logger.error("Redis health check failed", e);
        }
        
        return healthStatus;
    }
    
    @RequestMapping(value = "/api/redis/metrics", method = RequestMethod.GET)
    public @ResponseBody Map<String, Object> getRedisMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        try {
            if (redisTemplate == null) {
                metrics.put("status", "DISABLED");
                return metrics;
            }
            
            metrics.put("isRedisHealthy", pushNotificationService.isRedisHealthy());
            metrics.put("activeServerCount", pushNotificationService.getActiveServerCount());
            
            metrics.put("lockEventsPublished", getMetricValue("lock_events_published"));
            metrics.put("lockEventsReceived", getMetricValue("lock_events_received"));
            
            Map<String, Object> performance = new HashMap<>();
            performance.put("avgResponseTime", getAverageResponseTime());
            performance.put("connectionPoolUtilization", getConnectionPoolUtilization());
            metrics.put("performance", performance);
            
        } catch (Exception e) {
            metrics.put("error", e.getMessage());
            logger.error("Failed to retrieve Redis metrics", e);
        }
        
        return metrics;
    }
    
    @RequestMapping(value = "/api/redis/test", method = RequestMethod.GET)
    public @ResponseBody Map<String, Object> testRedisConnection() {
        Map<String, Object> testResult = new HashMap<>();
        
        try {
            if (redisTemplate == null) {
                testResult.put("success", false);
                testResult.put("message", "Redis is not configured");
                return testResult;
            }
            
            long startTime = System.currentTimeMillis();
            
            String testKey = "redis_test_" + System.currentTimeMillis();
            String testValue = "test_value_" + System.currentTimeMillis();
            
            redisTemplate.opsForValue().set(testKey, testValue);
            redisTemplate.expire(testKey, Duration.ofMinutes(1));
            
            Object retrievedValue = redisTemplate.opsForValue().get(testKey);
            
            boolean success = testValue.equals(retrievedValue);
            long duration = System.currentTimeMillis() - startTime;
            
            testResult.put("success", success);
            testResult.put("durationMs", duration);
            testResult.put("testKey", testKey);
            testResult.put("valueMatch", success);
            
            redisTemplate.delete(testKey);
            
            logger.info("Redis connection test completed: {} in {}ms", success ? "SUCCESS" : "FAILURE", duration);
            
        } catch (Exception e) {
            testResult.put("success", false);
            testResult.put("error", e.getMessage());
            logger.error("Redis connection test failed", e);
        }
        
        return testResult;
    }
    
    private int getMaxConnections() {
        try {
            return 20; // Default value from configuration
        } catch (Exception e) {
            return -1;
        }
    }
    
    private int getActiveConnections() {
        try {
            return 1; // Placeholder - would need JedisPool access for real implementation
        } catch (Exception e) {
            return -1;
        }
    }
    
    private Long getMetricValue(String metricName) {
        try {
            String key = "metrics:*:" + metricName;
            return redisTemplate.opsForValue().increment(key, 0);
        } catch (Exception e) {
            return 0L;
        }
    }
    
    private double getAverageResponseTime() {
        try {
            long startTime = System.currentTimeMillis();
            redisTemplate.opsForValue().get("ping_test");
            return (double) (System.currentTimeMillis() - startTime);
        } catch (Exception e) {
            return -1.0;
        }
    }
    
    private double getConnectionPoolUtilization() {
        return 0.5; // Placeholder - would need JedisPool access for real implementation
    }
}