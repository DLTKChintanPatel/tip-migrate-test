package com.tiptech.tipqaweb.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import javax.annotation.PostConstruct;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
public class RedisHealthCheckService {

    private static final Logger logger = LogManager.getLogger(RedisHealthCheckService.class);
    
    @Autowired(required = false)
    private RedisTemplate<String, Object> redisTemplate;

    @Value("${redis.enabled:true}")
    private boolean redisEnabled;

    @Value("${redis.healthcheck.interval:30000}")
    private long healthCheckInterval;

    @Value("${redis.healthcheck.timeout:5000}")
    private long healthCheckTimeout;

    private final AtomicBoolean redisAvailable = new AtomicBoolean(false);
    private final AtomicBoolean initialized = new AtomicBoolean(false);

    @PostConstruct
    public void init() {
        if (!redisEnabled || redisTemplate == null) {
            logger.info("Redis health check disabled - redis.enabled=false or RedisTemplate not available");
            initialized.set(true);
            return;
        }
        
        logger.info("Redis health check service initialized with interval: {}ms", healthCheckInterval);
        // Perform initial health check
        checkRedisHealth();
        initialized.set(true);
    }

    @Scheduled(fixedDelayString = "${redis.healthcheck.interval:30000}")
    public void scheduledHealthCheck() {
        if (!redisEnabled || redisTemplate == null) {
            return;
        }
        checkRedisHealth();
    }

    private void checkRedisHealth() {
        try {
            // Use ping command to check Redis connectivity
            String response = redisTemplate.getConnectionFactory().getConnection().ping();
            boolean isHealthy = "PONG".equals(response);
            
            boolean previousState = redisAvailable.get();
            redisAvailable.set(isHealthy);
            
            if (isHealthy && !previousState) {
                logger.info("Redis connection restored - health check passed");
            } else if (!isHealthy && previousState) {
                logger.warn("Redis connection lost - health check failed");
            } else if (isHealthy) {
                logger.debug("Redis health check passed");
            } else {
                logger.warn("Redis health check failed - no response to ping");
            }
            
        } catch (Exception e) {
            boolean previousState = redisAvailable.get();
            redisAvailable.set(false);
            
            if (previousState) {
                logger.error("Redis connection lost - health check failed", e);
            } else {
                logger.debug("Redis still unavailable - health check failed: {}", e.getMessage());
            }
        }
    }

    public boolean isRedisAvailable() {
        if (!redisEnabled || redisTemplate == null) {
            return false;
        }
        return redisAvailable.get();
    }

    public boolean isRedisEnabled() {
        return redisEnabled;
    }

    public boolean isInitialized() {
        return initialized.get();
    }

    public void forceHealthCheck() {
        if (redisEnabled && redisTemplate != null) {
            logger.info("Forcing Redis health check");
            checkRedisHealth();
        }
    }

    public String getHealthStatus() {
        if (!redisEnabled) {
            return "DISABLED";
        }
        if (redisTemplate == null) {
            return "NOT_CONFIGURED";
        }
        if (!initialized.get()) {
            return "INITIALIZING";
        }
        return redisAvailable.get() ? "HEALTHY" : "UNHEALTHY";
    }
}