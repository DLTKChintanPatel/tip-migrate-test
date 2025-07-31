// LINT_TAG A5B2C8D1E4F7A9B3C6D9E2F5A8B1C4D7E0F3A6B9C2D5E8F1A4B7C0D3E6F9A2B5
/*
 * Redis Health Check Service
 * Monitors Redis availability and provides fallback mechanisms
 * for graceful degradation when Redis is unavailable
 */
package com.tiptech.tipqaweb.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class RedisHealthService {
    
    private static final Logger logger = LogManager.getLogger(RedisHealthService.class);
    private static final String HEALTH_CHECK_KEY = "tip:health:check";
    
    @Autowired
    private RedisTemplate<String, String> redisTemplate;
    
    @Autowired
    private RedisConnectionFactory redisConnectionFactory;
    
    @Value("${redis.health.enabled:true}")
    private boolean healthCheckEnabled;
    
    @Value("${redis.health.timeout:3000}")
    private long healthCheckTimeout;
    
    @Value("${redis.health.retry.attempts:3}")
    private int maxRetryAttempts;
    
    @Value("${redis.health.retry.delay:1000}")
    private long retryDelay;
    
    private final AtomicBoolean redisAvailable = new AtomicBoolean(false);
    private final AtomicLong lastSuccessfulCheck = new AtomicLong(0);
    private final AtomicLong consecutiveFailures = new AtomicLong(0);
    
    @PostConstruct
    public void initialize() {
        if (healthCheckEnabled) {
            performHealthCheck();
            logger.info("Redis health service initialized. Current status: {}", 
                       redisAvailable.get() ? "AVAILABLE" : "UNAVAILABLE");
        } else {
            logger.info("Redis health checks disabled");
            redisAvailable.set(true);
        }
    }
    
    @Scheduled(fixedDelayString = "${redis.health.interval:30000}")
    public void scheduledHealthCheck() {
        if (healthCheckEnabled) {
            performHealthCheck();
        }
    }
    
    public boolean isRedisAvailable() {
        return redisAvailable.get();
    }
    
    public long getLastSuccessfulCheckTime() {
        return lastSuccessfulCheck.get();
    }
    
    public long getConsecutiveFailures() {
        return consecutiveFailures.get();
    }
    
    public HealthStatus getDetailedStatus() {
        return new HealthStatus(
            redisAvailable.get(),
            lastSuccessfulCheck.get(),
            consecutiveFailures.get(),
            System.currentTimeMillis()
        );
    }
    
    public boolean performHealthCheck() {
        return performHealthCheckWithRetry(maxRetryAttempts);
    }
    
    private boolean performHealthCheckWithRetry(int attemptsRemaining) {
        if (attemptsRemaining <= 0) {
            markRedisUnavailable();
            return false;
        }
        
        try {
            String testValue = String.valueOf(System.currentTimeMillis());
            
            redisTemplate.opsForValue().set(HEALTH_CHECK_KEY, testValue, 30, TimeUnit.SECONDS);
            String retrievedValue = redisTemplate.opsForValue().get(HEALTH_CHECK_KEY);
            
            if (testValue.equals(retrievedValue)) {
                markRedisAvailable();
                return true;
            } else {
                logger.warn("Redis health check failed: value mismatch. Expected: {}, Got: {}", 
                           testValue, retrievedValue);
            }
        } catch (Exception e) {
            logger.warn("Redis health check failed (attempt {}): {}", 
                       (maxRetryAttempts - attemptsRemaining + 1), e.getMessage());
            
            if (attemptsRemaining > 1) {
                try {
                    Thread.sleep(retryDelay);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                    logger.warn("Health check retry interrupted");
                }
                return performHealthCheckWithRetry(attemptsRemaining - 1);
            }
        }
        
        markRedisUnavailable();
        return false;
    }
    
    private void markRedisAvailable() {
        boolean wasUnavailable = !redisAvailable.getAndSet(true);
        lastSuccessfulCheck.set(System.currentTimeMillis());
        consecutiveFailures.set(0);
        
        if (wasUnavailable) {
            logger.info("Redis connection restored after {} consecutive failures", 
                       consecutiveFailures.get());
        }
    }
    
    private void markRedisUnavailable() {
        boolean wasAvailable = redisAvailable.getAndSet(false);
        long failures = consecutiveFailures.incrementAndGet();
        
        if (wasAvailable) {
            logger.error("Redis connection lost. Starting fallback mode.");
        } else if (failures % 10 == 0) {
            logger.error("Redis still unavailable after {} consecutive failures", failures);
        }
    }
    
    public boolean testConnection() {
        try {
            return redisConnectionFactory.getConnection().ping() != null;
        } catch (Exception e) {
            logger.debug("Redis ping failed: {}", e.getMessage());
            return false;
        }
    }
    
    public static class HealthStatus {
        private final boolean available;
        private final long lastSuccessfulCheck;
        private final long consecutiveFailures;
        private final long checkTime;
        
        public HealthStatus(boolean available, long lastSuccessfulCheck, 
                           long consecutiveFailures, long checkTime) {
            this.available = available;
            this.lastSuccessfulCheck = lastSuccessfulCheck;
            this.consecutiveFailures = consecutiveFailures;
            this.checkTime = checkTime;
        }
        
        public boolean isAvailable() { return available; }
        public long getLastSuccessfulCheck() { return lastSuccessfulCheck; }
        public long getConsecutiveFailures() { return consecutiveFailures; }
        public long getCheckTime() { return checkTime; }
        
        public String getStatusSummary() {
            if (available) {
                return "HEALTHY";
            } else {
                long timeSinceLastSuccess = checkTime - lastSuccessfulCheck;
                return String.format("UNHEALTHY (down for %d ms, %d consecutive failures)", 
                                    timeSinceLastSuccess, consecutiveFailures);
            }
        }
        
        @Override
        public String toString() {
            return String.format("RedisHealthStatus{available=%s, lastCheck=%s, failures=%d, status='%s'}", 
                               available, 
                               LocalDateTime.now(), 
                               consecutiveFailures, 
                               getStatusSummary());
        }
    }
}