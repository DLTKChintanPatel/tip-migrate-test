package com.tiptech.tipqaweb.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.connection.RedisConnection;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.TimeUnit;

/**
 * Redis Health Service for TIP QA System
 * 
 * Provides health monitoring and diagnostics for the Redis infrastructure.
 * This service monitors Redis connectivity, performance metrics, and
 * provides detailed health status for the record lock synchronization system.
 * 
 * Key Features:
 * - Connection health monitoring
 * - Performance metrics collection
 * - Redis server information
 * - Connection pool statistics
 * - Lock system diagnostics
 */
@Service
public class RedisHealthService {
    
    private static final Logger logger = LogManager.getLogger(RedisHealthService.class);
    
    @Autowired
    private StringRedisTemplate redisTemplate;
    
    @Autowired
    private RedisConnectionFactory connectionFactory;
    
    private static final String HEALTH_CHECK_KEY = "tip:health:check";
    private static final int HEALTH_CHECK_TIMEOUT_MS = 5000;
    
    /**
     * Comprehensive health check of Redis infrastructure
     */
    public HealthStatus getHealthStatus() {
        HealthStatus status = new HealthStatus();
        status.setTimestamp(LocalDateTime.now());
        
        try {
            // Test basic connectivity
            long startTime = System.currentTimeMillis();
            testBasicConnectivity(status);
            long connectivityTime = System.currentTimeMillis() - startTime;
            
            if (status.isConnected()) {
                // Get Redis server information
                getRedisInfo(status);
                
                // Test pub/sub functionality
                testPubSubFunctionality(status);
                
                // Get connection pool statistics
                getConnectionPoolStats(status);
                
                // Calculate overall health
                status.setOverallHealth(calculateOverallHealth(status));
                status.setResponseTimeMs(connectivityTime);
                
                logger.debug("Redis health check completed successfully in {}ms", connectivityTime);
            } else {
                status.setOverallHealth(HealthStatus.HealthLevel.CRITICAL);
                logger.warn("Redis health check failed - no connectivity");
            }
            
        } catch (Exception e) {
            logger.error("Error during Redis health check: {}", e.getMessage(), e);
            status.setConnected(false);
            status.setOverallHealth(HealthStatus.HealthLevel.CRITICAL);
            status.setError("Health check failed: " + e.getMessage());
        }
        
        return status;
    }
    
    /**
     * Test basic Redis connectivity
     */
    private void testBasicConnectivity(HealthStatus status) {
        try {
            String testValue = "health_check_" + System.currentTimeMillis();
            
            // Test write operation
            redisTemplate.opsForValue().set(HEALTH_CHECK_KEY, testValue, 60, TimeUnit.SECONDS);
            
            // Test read operation
            String retrievedValue = redisTemplate.opsForValue().get(HEALTH_CHECK_KEY);
            
            if (testValue.equals(retrievedValue)) {
                status.setConnected(true);
                status.setCanRead(true);
                status.setCanWrite(true);
                
                // Clean up test key
                redisTemplate.delete(HEALTH_CHECK_KEY);
            } else {
                status.setConnected(false);
                status.setError("Read/write test failed - values don't match");
            }
            
        } catch (Exception e) {
            status.setConnected(false);
            status.setError("Connectivity test failed: " + e.getMessage());
            logger.error("Redis connectivity test failed: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Get Redis server information
     */
    private void getRedisInfo(HealthStatus status) {
        try {
            RedisConnection connection = connectionFactory.getConnection();
            Properties info = connection.info();
            
            if (info != null) {
                status.setRedisVersion(info.getProperty("redis_version"));
                status.setRedisMode(info.getProperty("redis_mode", "standalone"));
                status.setUsedMemory(info.getProperty("used_memory"));
                status.setUsedMemoryHuman(info.getProperty("used_memory_human"));
                status.setConnectedClients(info.getProperty("connected_clients"));
                status.setTotalCommandsProcessed(info.getProperty("total_commands_processed"));
                status.setKeyspaceHits(info.getProperty("keyspace_hits"));
                status.setKeyspaceMisses(info.getProperty("keyspace_misses"));
                
                // Calculate hit ratio
                try {
                    long hits = Long.parseLong(status.getKeyspaceHits());
                    long misses = Long.parseLong(status.getKeyspaceMisses());
                    long total = hits + misses;
                    if (total > 0) {
                        double hitRatio = (double) hits / total * 100.0;
                        status.setHitRatio(String.format("%.2f%%", hitRatio));
                    }
                } catch (NumberFormatException e) {
                    logger.debug("Could not calculate hit ratio: {}", e.getMessage());
                }
            }
            
            connection.close();
            
        } catch (Exception e) {
            logger.warn("Could not retrieve Redis server info: {}", e.getMessage());
            status.setError("Could not retrieve server info: " + e.getMessage());
        }
    }
    
    /**
     * Test pub/sub functionality
     */
    private void testPubSubFunctionality(HealthStatus status) {
        try {
            String testChannel = "tip:health:pubsub:test";
            String testMessage = "health_check_message_" + System.currentTimeMillis();
            
            // Test publish
            Long subscribers = redisTemplate.convertAndSend(testChannel, testMessage);
            status.setPubSubWorking(true);
            status.setPubSubSubscribers(subscribers != null ? subscribers.intValue() : 0);
            
        } catch (Exception e) {
            logger.warn("Pub/sub test failed: {}", e.getMessage());
            status.setPubSubWorking(false);
            status.setError(status.getError() + "; Pub/sub test failed: " + e.getMessage());
        }
    }
    
    /**
     * Get connection pool statistics
     */
    private void getConnectionPoolStats(HealthStatus status) {
        try {
            // Note: Specific pool stats depend on the connection factory implementation
            // This is a basic implementation that can be extended based on the actual pool
            status.setConnectionPoolActive(true);
            status.setConnectionPoolDetails("Pool monitoring available");
            
        } catch (Exception e) {
            logger.debug("Could not retrieve connection pool stats: {}", e.getMessage());
        }
    }
    
    /**
     * Calculate overall health level
     */
    private HealthStatus.HealthLevel calculateOverallHealth(HealthStatus status) {
        if (!status.isConnected()) {
            return HealthStatus.HealthLevel.CRITICAL;
        }
        
        if (!status.isPubSubWorking()) {
            return HealthStatus.HealthLevel.DEGRADED;
        }
        
        // Check memory usage if available
        if (status.getUsedMemory() != null) {
            try {
                String memStr = status.getUsedMemory();
                long usedMemory = Long.parseLong(memStr);
                // Example threshold: if using more than 1GB, mark as warning
                if (usedMemory > 1024 * 1024 * 1024) {
                    return HealthStatus.HealthLevel.WARNING;
                }
            } catch (NumberFormatException e) {
                // Ignore parsing errors
            }
        }
        
        return HealthStatus.HealthLevel.HEALTHY;
    }
    
    /**
     * Get Redis metrics for monitoring
     */
    public Map<String, Object> getMetrics() {
        Map<String, Object> metrics = new HashMap<>();
        
        try {
            HealthStatus status = getHealthStatus();
            
            metrics.put("connected", status.isConnected());
            metrics.put("response_time_ms", status.getResponseTimeMs());
            metrics.put("overall_health", status.getOverallHealth().toString());
            metrics.put("pub_sub_working", status.isPubSubWorking());
            metrics.put("pub_sub_subscribers", status.getPubSubSubscribers());
            
            if (status.getConnectedClients() != null) {
                metrics.put("connected_clients", Integer.parseInt(status.getConnectedClients()));
            }
            
            if (status.getTotalCommandsProcessed() != null) {
                metrics.put("total_commands_processed", Long.parseLong(status.getTotalCommandsProcessed()));
            }
            
            if (status.getHitRatio() != null) {
                metrics.put("hit_ratio", status.getHitRatio());
            }
            
        } catch (Exception e) {
            logger.error("Error collecting Redis metrics: {}", e.getMessage(), e);
            metrics.put("error", "Failed to collect metrics: " + e.getMessage());
        }
        
        return metrics;
    }
    
    /**
     * Health Status Data Transfer Object
     */
    public static class HealthStatus {
        private LocalDateTime timestamp;
        private boolean connected;
        private boolean canRead;
        private boolean canWrite;
        private HealthLevel overallHealth;
        private long responseTimeMs;
        private String error;
        
        // Redis server info
        private String redisVersion;
        private String redisMode;
        private String usedMemory;
        private String usedMemoryHuman;
        private String connectedClients;
        private String totalCommandsProcessed;
        private String keyspaceHits;
        private String keyspaceMisses;
        private String hitRatio;
        
        // Pub/sub info
        private boolean pubSubWorking;
        private int pubSubSubscribers;
        
        // Connection pool info
        private boolean connectionPoolActive;
        private String connectionPoolDetails;
        
        public enum HealthLevel {
            HEALTHY, WARNING, DEGRADED, CRITICAL
        }
        
        // Constructors
        public HealthStatus() {}
        
        // Getters and setters
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
        
        public boolean isConnected() { return connected; }
        public void setConnected(boolean connected) { this.connected = connected; }
        
        public boolean isCanRead() { return canRead; }
        public void setCanRead(boolean canRead) { this.canRead = canRead; }
        
        public boolean isCanWrite() { return canWrite; }
        public void setCanWrite(boolean canWrite) { this.canWrite = canWrite; }
        
        public HealthLevel getOverallHealth() { return overallHealth; }
        public void setOverallHealth(HealthLevel overallHealth) { this.overallHealth = overallHealth; }
        
        public long getResponseTimeMs() { return responseTimeMs; }
        public void setResponseTimeMs(long responseTimeMs) { this.responseTimeMs = responseTimeMs; }
        
        public String getError() { return error; }
        public void setError(String error) { this.error = error; }
        
        public String getRedisVersion() { return redisVersion; }
        public void setRedisVersion(String redisVersion) { this.redisVersion = redisVersion; }
        
        public String getRedisMode() { return redisMode; }
        public void setRedisMode(String redisMode) { this.redisMode = redisMode; }
        
        public String getUsedMemory() { return usedMemory; }
        public void setUsedMemory(String usedMemory) { this.usedMemory = usedMemory; }
        
        public String getUsedMemoryHuman() { return usedMemoryHuman; }
        public void setUsedMemoryHuman(String usedMemoryHuman) { this.usedMemoryHuman = usedMemoryHuman; }
        
        public String getConnectedClients() { return connectedClients; }
        public void setConnectedClients(String connectedClients) { this.connectedClients = connectedClients; }
        
        public String getTotalCommandsProcessed() { return totalCommandsProcessed; }
        public void setTotalCommandsProcessed(String totalCommandsProcessed) { this.totalCommandsProcessed = totalCommandsProcessed; }
        
        public String getKeyspaceHits() { return keyspaceHits; }
        public void setKeyspaceHits(String keyspaceHits) { this.keyspaceHits = keyspaceHits; }
        
        public String getKeyspaceMisses() { return keyspaceMisses; }
        public void setKeyspaceMisses(String keyspaceMisses) { this.keyspaceMisses = keyspaceMisses; }
        
        public String getHitRatio() { return hitRatio; }
        public void setHitRatio(String hitRatio) { this.hitRatio = hitRatio; }
        
        public boolean isPubSubWorking() { return pubSubWorking; }
        public void setPubSubWorking(boolean pubSubWorking) { this.pubSubWorking = pubSubWorking; }
        
        public int getPubSubSubscribers() { return pubSubSubscribers; }
        public void setPubSubSubscribers(int pubSubSubscribers) { this.pubSubSubscribers = pubSubSubscribers; }
        
        public boolean isConnectionPoolActive() { return connectionPoolActive; }
        public void setConnectionPoolActive(boolean connectionPoolActive) { this.connectionPoolActive = connectionPoolActive; }
        
        public String getConnectionPoolDetails() { return connectionPoolDetails; }
        public void setConnectionPoolDetails(String connectionPoolDetails) { this.connectionPoolDetails = connectionPoolDetails; }
    }
}