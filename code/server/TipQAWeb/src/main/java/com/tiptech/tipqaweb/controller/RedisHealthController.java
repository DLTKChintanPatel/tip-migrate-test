// LINT_TAG B8F1A5C3D9E6F2A7B4C1D8E5F9A2B6C3D0E7F4A1B8C5D2E9F6A3B0C7D4E1F8A5
/*
 * Redis Health and Management Controller
 * Provides endpoints for monitoring Redis health, statistics, and management
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaweb.service.RedisEnhancedPushNotificationService;
import com.tiptech.tipqaweb.service.RedisHealthService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/redis")
public class RedisHealthController {
    
    private static final Logger logger = LogManager.getLogger(RedisHealthController.class);
    
    @Autowired
    private RedisHealthService redisHealthService;
    
    @Autowired
    private RedisEnhancedPushNotificationService notificationService;
    
    @Autowired
    private HttpSession httpSession;
    
    @RequestMapping(value = "/health", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getRedisHealth() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemConfig999"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                
                RedisHealthService.HealthStatus status = redisHealthService.getDetailedStatus();
                Map<String, Object> response = new HashMap<>();
                
                response.put("available", status.isAvailable());
                response.put("status", status.getStatusSummary());
                response.put("lastSuccessfulCheck", status.getLastSuccessfulCheck());
                response.put("consecutiveFailures", status.getConsecutiveFailures());
                response.put("checkTime", status.getCheckTime());
                
                HttpStatus httpStatus = status.isAvailable() ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
                return ResponseEntity.status(httpStatus).body(response);
                
            } else {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Unauthorized Access");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(errorResponse);
            }
        } catch (Exception e) {
            logger.error("Error getting Redis health status: {}", e.getMessage(), e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Internal server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @RequestMapping(value = "/health/check", method = RequestMethod.POST)
    public ResponseEntity<Map<String, Object>> performHealthCheck() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemConfig999"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                
                boolean result = redisHealthService.performHealthCheck();
                Map<String, Object> response = new HashMap<>();
                
                response.put("healthCheckPerformed", true);
                response.put("result", result);
                response.put("status", result ? "HEALTHY" : "UNHEALTHY");
                response.put("timestamp", System.currentTimeMillis());
                
                return ResponseEntity.ok(response);
                
            } else {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Unauthorized Access");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(errorResponse);
            }
        } catch (Exception e) {
            logger.error("Error performing Redis health check: {}", e.getMessage(), e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Health check failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @RequestMapping(value = "/statistics", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getRedisStatistics() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemConfig999"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                
                RedisEnhancedPushNotificationService.MessageStatistics stats = notificationService.getStatistics();
                RedisHealthService.HealthStatus health = redisHealthService.getDetailedStatus();
                
                Map<String, Object> response = new HashMap<>();
                
                // Message statistics
                response.put("redisMessagesSent", stats.getRedisMessagesSent());
                response.put("fallbackMessagesSent", stats.getFallbackMessagesSent());
                response.put("redisMessagesReceived", stats.getRedisMessagesReceived());
                response.put("totalMessagesSent", stats.getTotalMessagesSent());
                
                // Health statistics
                response.put("redisAvailable", health.isAvailable());
                response.put("lastSuccessfulCheck", health.getLastSuccessfulCheck());
                response.put("consecutiveFailures", health.getConsecutiveFailures());
                
                // Performance metrics
                double redisSuccessRate = stats.getTotalMessagesSent() > 0 ? 
                    (double) stats.getRedisMessagesSent() / stats.getTotalMessagesSent() * 100 : 0;
                response.put("redisSuccessRate", Math.round(redisSuccessRate * 100.0) / 100.0);
                
                response.put("timestamp", System.currentTimeMillis());
                
                return ResponseEntity.ok(response);
                
            } else {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Unauthorized Access");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(errorResponse);
            }
        } catch (Exception e) {
            logger.error("Error getting Redis statistics: {}", e.getMessage(), e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to retrieve statistics: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @RequestMapping(value = "/info", method = RequestMethod.GET)
    public ResponseEntity<Map<String, Object>> getRedisInfo() {
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmSystemConfig999"};
        
        try {
            if (StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                
                Map<String, Object> response = new HashMap<>();
                
                // System information
                response.put("redisIntegrationEnabled", true);
                response.put("fallbackEnabled", true);
                response.put("healthCheckEnabled", true);
                
                // Feature status
                response.put("pubsubEnabled", true);
                response.put("connectionPoolingEnabled", true);
                response.put("clusterSupported", true);
                response.put("sslSupported", true);
                
                // Integration points
                response.put("lockRecordChannel", "lock_record");
                response.put("fallbackSystem", "MessageJob/ServiceRegistry");
                response.put("websocketIntegration", true);
                
                return ResponseEntity.ok(response);
                
            } else {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Unauthorized Access");
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(errorResponse);
            }
        } catch (Exception e) {
            logger.error("Error getting Redis info: {}", e.getMessage(), e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to retrieve info: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}