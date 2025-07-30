// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Redis Health Check Service
 * Provides monitoring and health check capabilities for Redis infrastructure
 */
package com.tiptech.tipqaweb.service;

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
public class RedisHealthCheckService {

    @Autowired
    private RedisTemplate<String, String> stringRedisTemplate;

    @Autowired
    private RedisConnectionFactory redisConnectionFactory;

    private static final String HEALTH_CHECK_KEY = "health_check:";
    private static final String HEALTH_CHECK_VALUE = "ping";

    /**
     * Performs a comprehensive health check of Redis infrastructure
     * @return Health check results
     */
    public HealthCheckResult performHealthCheck() {
        HealthCheckResult result = new HealthCheckResult();
        long startTime = System.currentTimeMillis();

        try {
            // Test basic connectivity
            testBasicConnectivity(result);
            
            // Test read/write operations
            testReadWriteOperations(result);
            
            // Test pub/sub functionality
            testPubSubFunctionality(result);
            
            // Get Redis info
            getRedisInfo(result);
            
            result.setOverallStatus(HealthStatus.HEALTHY);
            result.addDetail("message", "All Redis health checks passed");
            
        } catch (Exception e) {
            result.setOverallStatus(HealthStatus.UNHEALTHY);
            result.addDetail("error", e.getMessage());
            result.addDetail("message", "Redis health check failed");
        }

        long endTime = System.currentTimeMillis();
        result.setResponseTimeMs(endTime - startTime);
        result.setTimestamp(LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));

        return result;
    }

    /**
     * Performs a quick health check (ping only)
     * @return true if Redis is responding, false otherwise
     */
    public boolean isRedisAvailable() {
        try {
            String response = stringRedisTemplate.execute(connection -> {
                return connection.ping();
            });
            return "PONG".equals(response);
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Gets Redis server information
     * @return Redis server info map
     */
    public Map<String, String> getRedisServerInfo() {
        try {
            return stringRedisTemplate.execute(connection -> {
                Map<String, String> info = new HashMap<>();
                String infoString = new String(connection.info());
                
                // Parse info string into key-value pairs
                String[] lines = infoString.split("\r\n");
                for (String line : lines) {
                    if (!line.startsWith("#") && line.contains(":")) {
                        String[] parts = line.split(":", 2);
                        if (parts.length == 2) {
                            info.put(parts[0].trim(), parts[1].trim());
                        }
                    }
                }
                
                return info;
            });
        } catch (Exception e) {
            Map<String, String> errorInfo = new HashMap<>();
            errorInfo.put("error", e.getMessage());
            return errorInfo;
        }
    }

    /**
     * Gets connection pool statistics
     * @return Connection pool stats
     */
    public Map<String, Object> getConnectionPoolStats() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Note: This is a simplified version. In a real implementation,
            // you would access the actual connection pool metrics
            stats.put("status", "Connection pool monitoring not fully implemented");
            stats.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
            
            // Basic connectivity test
            boolean isConnected = isRedisAvailable();
            stats.put("connected", isConnected);
            
        } catch (Exception e) {
            stats.put("error", e.getMessage());
        }
        
        return stats;
    }

    private void testBasicConnectivity(HealthCheckResult result) {
        try {
            String response = stringRedisTemplate.execute(connection -> {
                return connection.ping();
            });
            
            if ("PONG".equals(response)) {
                result.addDetail("connectivity", "OK");
            } else {
                throw new RuntimeException("Unexpected ping response: " + response);
            }
        } catch (Exception e) {
            result.addDetail("connectivity", "FAILED: " + e.getMessage());
            throw e;
        }
    }

    private void testReadWriteOperations(HealthCheckResult result) {
        String testKey = HEALTH_CHECK_KEY + System.currentTimeMillis();
        String testValue = HEALTH_CHECK_VALUE + "_" + System.currentTimeMillis();
        
        try {
            // Test write
            stringRedisTemplate.opsForValue().set(testKey, testValue, 60, TimeUnit.SECONDS);
            
            // Test read
            String retrievedValue = stringRedisTemplate.opsForValue().get(testKey);
            
            if (testValue.equals(retrievedValue)) {
                result.addDetail("read_write", "OK");
            } else {
                throw new RuntimeException("Read/write test failed. Expected: " + testValue + ", Got: " + retrievedValue);
            }
            
            // Cleanup
            stringRedisTemplate.delete(testKey);
            
        } catch (Exception e) {
            result.addDetail("read_write", "FAILED: " + e.getMessage());
            throw e;
        }
    }

    private void testPubSubFunctionality(HealthCheckResult result) {
        try {
            // Test publish capability (subscriber test would be more complex)
            String testChannel = "health_check_channel";
            String testMessage = "health_check_message_" + System.currentTimeMillis();
            
            Long subscribers = stringRedisTemplate.convertAndSend(testChannel, testMessage);
            result.addDetail("pub_sub", "OK (published to " + subscribers + " subscribers)");
            
        } catch (Exception e) {
            result.addDetail("pub_sub", "FAILED: " + e.getMessage());
            throw e;
        }
    }

    private void getRedisInfo(HealthCheckResult result) {
        try {
            Map<String, String> info = getRedisServerInfo();
            
            // Extract key metrics
            result.addDetail("redis_version", info.getOrDefault("redis_version", "unknown"));
            result.addDetail("connected_clients", info.getOrDefault("connected_clients", "unknown"));
            result.addDetail("used_memory_human", info.getOrDefault("used_memory_human", "unknown"));
            result.addDetail("total_commands_processed", info.getOrDefault("total_commands_processed", "unknown"));
            
        } catch (Exception e) {
            result.addDetail("redis_info", "FAILED: " + e.getMessage());
        }
    }

    public enum HealthStatus {
        HEALTHY, UNHEALTHY, DEGRADED
    }

    public static class HealthCheckResult {
        private HealthStatus overallStatus;
        private long responseTimeMs;
        private String timestamp;
        private Map<String, String> details = new HashMap<>();

        public HealthStatus getOverallStatus() { return overallStatus; }
        public void setOverallStatus(HealthStatus overallStatus) { this.overallStatus = overallStatus; }

        public long getResponseTimeMs() { return responseTimeMs; }
        public void setResponseTimeMs(long responseTimeMs) { this.responseTimeMs = responseTimeMs; }

        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

        public Map<String, String> getDetails() { return details; }
        public void setDetails(Map<String, String> details) { this.details = details; }
        
        public void addDetail(String key, String value) { this.details.put(key, value); }
        
        @Override
        public String toString() {
            return "HealthCheckResult{" +
                    "status=" + overallStatus +
                    ", responseTime=" + responseTimeMs + "ms" +
                    ", timestamp='" + timestamp + '\'' +
                    ", details=" + details +
                    '}';
        }
    }
}