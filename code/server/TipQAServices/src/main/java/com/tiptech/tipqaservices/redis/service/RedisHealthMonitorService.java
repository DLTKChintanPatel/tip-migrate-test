package com.tiptech.tipqaservices.redis.service;

import com.tiptech.tipqaservices.redis.pubsub.LockEventPublisher;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.time.LocalDateTime;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Service for monitoring Redis health and performing maintenance tasks
 */
@Service
public class RedisHealthMonitorService {

    private static final Logger logger = LogManager.getLogger(RedisHealthMonitorService.class);
    
    private final AtomicBoolean redisHealthy = new AtomicBoolean(true);
    private final AtomicLong lastHealthCheck = new AtomicLong(System.currentTimeMillis());
    private final AtomicLong totalHealthChecks = new AtomicLong(0);
    private final AtomicLong failedHealthChecks = new AtomicLong(0);

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private RedisConnectionFactory redisConnectionFactory;

    @Autowired
    private LockEventPublisher lockEventPublisher;

    @Autowired
    private LockSynchronizationService lockSynchronizationService;

    @Autowired
    private String serverInstanceId;

    @PostConstruct
    public void initialize() {
        logger.info("Redis Health Monitor Service initialized for server instance: {}", serverInstanceId);
        performInitialHealthCheck();
    }

    @PreDestroy
    public void shutdown() {
        logger.info("Redis Health Monitor Service shutting down");
        lockEventPublisher.publishServerHealthCheck(serverInstanceId, "SHUTTING_DOWN");
    }

    /**
     * Performs periodic health checks on Redis connection
     * Runs every 30 seconds
     */
    @Scheduled(fixedRate = 30000)
    public void performHealthCheck() {
        try {
            totalHealthChecks.incrementAndGet();
            lastHealthCheck.set(System.currentTimeMillis());

            // Test basic Redis connectivity
            String testKey = "health:check:" + serverInstanceId;
            String testValue = String.valueOf(System.currentTimeMillis());
            
            redisTemplate.opsForValue().set(testKey, testValue);
            String retrievedValue = (String) redisTemplate.opsForValue().get(testKey);
            redisTemplate.delete(testKey);

            if (testValue.equals(retrievedValue)) {
                if (!redisHealthy.get()) {
                    logger.info("Redis connection restored");
                    redisHealthy.set(true);
                    lockEventPublisher.publishServerHealthCheck(serverInstanceId, "HEALTHY");
                }
            } else {
                throw new RuntimeException("Health check value mismatch");
            }

        } catch (Exception e) {
            failedHealthChecks.incrementAndGet();
            logger.error("Redis health check failed: {}", e.getMessage(), e);
            
            if (redisHealthy.get()) {
                redisHealthy.set(false);
                lockEventPublisher.publishServerHealthCheck(serverInstanceId, "UNHEALTHY");
            }
        }
    }

    /**
     * Performs periodic cleanup of expired locks
     * Runs every 5 minutes
     */
    @Scheduled(fixedRate = 300000)
    public void performLockCleanup() {
        try {
            int cleanedUp = lockSynchronizationService.cleanupExpiredLocks();
            if (cleanedUp > 0) {
                logger.info("Lock cleanup completed: {} expired locks removed", cleanedUp);
            }
        } catch (Exception e) {
            logger.error("Error during scheduled lock cleanup: {}", e.getMessage(), e);
        }
    }

    /**
     * Publishes periodic server heartbeat
     * Runs every 60 seconds
     */
    @Scheduled(fixedRate = 60000)
    public void publishHeartbeat() {
        try {
            if (redisHealthy.get()) {
                lockEventPublisher.publishServerHealthCheck(serverInstanceId, "HEALTHY");
            }
        } catch (Exception e) {
            logger.error("Error publishing server heartbeat: {}", e.getMessage(), e);
        }
    }

    /**
     * Performs connection pool monitoring
     * Runs every 2 minutes
     */
    @Scheduled(fixedRate = 120000)
    public void monitorConnectionPool() {
        try {
            // Log connection pool statistics if available
            // This is implementation-specific to the connection factory
            logger.debug("Connection pool monitoring - Active connections: {}", 
                getActiveConnectionCount());
        } catch (Exception e) {
            logger.warn("Unable to monitor connection pool: {}", e.getMessage());
        }
    }

    /**
     * Gets Redis health status
     * @return RedisHealthStatus object with current health information
     */
    public RedisHealthStatus getHealthStatus() {
        return new RedisHealthStatus(
            redisHealthy.get(),
            lastHealthCheck.get(),
            totalHealthChecks.get(),
            failedHealthChecks.get(),
            serverInstanceId,
            LocalDateTime.now(),
            getActiveConnectionCount()
        );
    }

    /**
     * Forces a health check
     * @return true if Redis is healthy, false otherwise
     */
    public boolean forceHealthCheck() {
        performHealthCheck();
        return redisHealthy.get();
    }

    /**
     * Tests Redis connectivity
     * @return true if Redis is reachable, false otherwise
     */
    public boolean testConnectivity() {
        try {
            String testKey = "connectivity:test:" + System.currentTimeMillis();
            redisTemplate.opsForValue().set(testKey, "test");
            redisTemplate.delete(testKey);
            return true;
        } catch (Exception e) {
            logger.error("Connectivity test failed: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Gets memory usage information from Redis
     * @return Memory usage information
     */
    public RedisMemoryInfo getMemoryInfo() {
        try {
            // This would require Redis INFO command access
            // Implementation depends on the specific Redis setup
            return new RedisMemoryInfo(0L, 0L, 0L, 0.0);
        } catch (Exception e) {
            logger.warn("Unable to retrieve memory info: {}", e.getMessage());
            return new RedisMemoryInfo(0L, 0L, 0L, 0.0);
        }
    }

    private void performInitialHealthCheck() {
        logger.info("Performing initial Redis health check...");
        performHealthCheck();
        
        if (redisHealthy.get()) {
            logger.info("Redis is healthy and ready");
            lockEventPublisher.publishServerHealthCheck(serverInstanceId, "HEALTHY");
        } else {
            logger.error("Redis initial health check failed");
        }
    }

    private int getActiveConnectionCount() {
        // This is a placeholder implementation
        // Actual implementation would depend on the connection factory type
        try {
            return 1; // Simplified for this implementation
        } catch (Exception e) {
            return -1;
        }
    }

    /**
     * Redis health status information
     */
    public static class RedisHealthStatus {
        private final boolean healthy;
        private final long lastCheckTime;
        private final long totalChecks;
        private final long failedChecks;
        private final String serverInstance;
        private final LocalDateTime timestamp;
        private final int activeConnections;

        public RedisHealthStatus(boolean healthy, long lastCheckTime, long totalChecks, 
                               long failedChecks, String serverInstance, LocalDateTime timestamp, 
                               int activeConnections) {
            this.healthy = healthy;
            this.lastCheckTime = lastCheckTime;
            this.totalChecks = totalChecks;
            this.failedChecks = failedChecks;
            this.serverInstance = serverInstance;
            this.timestamp = timestamp;
            this.activeConnections = activeConnections;
        }

        public boolean isHealthy() { return healthy; }
        public long getLastCheckTime() { return lastCheckTime; }
        public long getTotalChecks() { return totalChecks; }
        public long getFailedChecks() { return failedChecks; }
        public String getServerInstance() { return serverInstance; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public int getActiveConnections() { return activeConnections; }
        public double getSuccessRate() { 
            return totalChecks > 0 ? ((double)(totalChecks - failedChecks) / totalChecks) * 100.0 : 0.0; 
        }
    }

    /**
     * Redis memory usage information
     */
    public static class RedisMemoryInfo {
        private final long usedMemory;
        private final long maxMemory;
        private final long availableMemory;
        private final double memoryUsagePercent;

        public RedisMemoryInfo(long usedMemory, long maxMemory, long availableMemory, double memoryUsagePercent) {
            this.usedMemory = usedMemory;
            this.maxMemory = maxMemory;
            this.availableMemory = availableMemory;
            this.memoryUsagePercent = memoryUsagePercent;
        }

        public long getUsedMemory() { return usedMemory; }
        public long getMaxMemory() { return maxMemory; }
        public long getAvailableMemory() { return availableMemory; }
        public double getMemoryUsagePercent() { return memoryUsagePercent; }
    }
}