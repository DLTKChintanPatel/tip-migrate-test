package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaweb.service.RedisRecordLockingService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

/**
 * Redis Health Check Controller for TIP Application
 * Provides health check endpoints for Redis infrastructure monitoring
 */
@RestController
@RequestMapping("/api/redis")
public class RedisHealthController {

    private static final Logger logger = LogManager.getLogger(RedisHealthController.class);

    private final RedisTemplate<String, String> redisTemplate;
    private final RedisRecordLockingService redisRecordLockingService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    public RedisHealthController(RedisTemplate<String, String> redisTemplate,
                                RedisRecordLockingService redisRecordLockingService) {
        this.redisTemplate = redisTemplate;
        this.redisRecordLockingService = redisRecordLockingService;
    }

    /**
     * Basic Redis health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> response = new HashMap<>();
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        
        try {
            // Test Redis connectivity
            redisTemplate.opsForValue().set("health:check", timestamp);
            String result = redisTemplate.opsForValue().get("health:check");
            
            if (timestamp.equals(result)) {
                redisTemplate.delete("health:check");
                
                response.put("status", "UP");
                response.put("message", "Redis is accessible and responding");
                response.put("timestamp", timestamp);
                response.put("redis_service", redisRecordLockingService.isHealthy() ? "HEALTHY" : "UNHEALTHY");
                
                return ResponseEntity.ok(response);
            } else {
                throw new RuntimeException("Redis response mismatch");
            }
            
        } catch (Exception e) {
            logger.error("Redis health check failed", e);
            
            response.put("status", "DOWN");
            response.put("message", "Redis health check failed: " + e.getMessage());
            response.put("timestamp", timestamp);
            response.put("redis_service", "UNAVAILABLE");
            
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
        }
    }

    /**
     * Detailed Redis health check with authentication
     */
    @GetMapping("/health/detailed")
    public ResponseEntity<Map<String, Object>> detailedHealth() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemAdmin323"}; // System admin access required
        
        Map<String, Object> response = new HashMap<>();
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        
        try {
            // Check user permissions
            if (!StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, 
                                                     menuAccessMapValues, menuAccessMap)) {
                response.put("status", "FORBIDDEN");
                response.put("message", "Insufficient permissions for detailed health check");
                response.put("timestamp", timestamp);
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
            }

            // Perform comprehensive health check
            RedisRecordLockingService.HealthCheckResult healthResult = 
                redisRecordLockingService.performHealthCheck();
            
            // Get Redis info
            Map<String, Object> redisInfo = getRedisInfo();
            
            // Get service activity
            Map<String, LocalDateTime> lastActivity = redisRecordLockingService.getLastActivity();
            
            response.put("status", healthResult.isHealthy() ? "UP" : "DOWN");
            response.put("message", healthResult.getMessage());
            response.put("timestamp", timestamp);
            response.put("service_status", healthResult.getStatus());
            response.put("redis_info", redisInfo);
            response.put("last_activity", lastActivity);
            response.put("pub_sub_healthy", redisRecordLockingService.isHealthy());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Detailed Redis health check failed", e);
            
            response.put("status", "ERROR");
            response.put("message", "Detailed health check failed: " + e.getMessage());
            response.put("timestamp", timestamp);
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Redis connection test endpoint
     */
    @GetMapping("/test-connection")
    public ResponseEntity<Map<String, Object>> testConnection() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemAdmin323"};
        
        Map<String, Object> response = new HashMap<>();
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        
        try {
            // Check user permissions
            if (!StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, 
                                                     menuAccessMapValues, menuAccessMap)) {
                response.put("status", "FORBIDDEN");
                response.put("message", "Insufficient permissions for connection test");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
            }

            // Test Redis connection with multiple operations
            String testKey = "test:connection:" + System.currentTimeMillis();
            String testValue = "connection_test_" + timestamp;
            
            // Set operation
            redisTemplate.opsForValue().set(testKey, testValue);
            
            // Get operation
            String retrievedValue = redisTemplate.opsForValue().get(testKey);
            
            // Delete operation
            Boolean deleted = redisTemplate.delete(testKey);
            
            // Verify operations
            if (testValue.equals(retrievedValue) && Boolean.TRUE.equals(deleted)) {
                response.put("status", "SUCCESS");
                response.put("message", "Redis connection test completed successfully");
                response.put("operations_tested", "SET, GET, DELETE");
                response.put("timestamp", timestamp);
                
                return ResponseEntity.ok(response);
            } else {
                throw new RuntimeException("Redis operations verification failed");
            }
            
        } catch (Exception e) {
            logger.error("Redis connection test failed", e);
            
            response.put("status", "FAILED");
            response.put("message", "Redis connection test failed: " + e.getMessage());
            response.put("timestamp", timestamp);
            
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
        }
    }

    /**
     * Trigger manual health check publication
     */
    @GetMapping("/publish-health")
    public ResponseEntity<Map<String, Object>> publishHealthCheck() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemAdmin323"};
        
        Map<String, Object> response = new HashMap<>();
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        
        try {
            // Check user permissions
            if (!StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, 
                                                     menuAccessMapValues, menuAccessMap)) {
                response.put("status", "FORBIDDEN");
                response.put("message", "Insufficient permissions to publish health check");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
            }

            // Publish health check
            redisRecordLockingService.publishHealthCheck();
            
            response.put("status", "SUCCESS");
            response.put("message", "Health check message published to Redis");
            response.put("timestamp", timestamp);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Failed to publish health check", e);
            
            response.put("status", "FAILED");
            response.put("message", "Failed to publish health check: " + e.getMessage());
            response.put("timestamp", timestamp);
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Get Redis server information
     */
    private Map<String, Object> getRedisInfo() {
        Map<String, Object> info = new HashMap<>();
        
        try {
            // Basic Redis information
            info.put("connection_factory", redisTemplate.getConnectionFactory().getClass().getSimpleName());
            info.put("connected", true);
            
            // Test basic operations to ensure connectivity
            String pingResult = redisTemplate.getConnectionFactory().getConnection().ping();
            info.put("ping_response", pingResult);
            
        } catch (Exception e) {
            logger.warn("Failed to get Redis info", e);
            info.put("connection_factory", "Unknown");
            info.put("connected", false);
            info.put("ping_response", "Failed: " + e.getMessage());
        }
        
        return info;
    }
}