package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.redis.service.RedisHealthService;
import com.tiptech.tipqaservices.redis.service.RedisLockEventService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/redis")
public class RedisHealthController {
    
    private static final Logger logger = LoggerFactory.getLogger(RedisHealthController.class);
    
    @Autowired
    private RedisHealthService redisHealthService;
    
    @Autowired
    private RedisLockEventService redisLockEventService;
    
    @GetMapping("/health")
    public ResponseEntity<RedisHealthService.RedisHealthStatus> getHealth() {
        try {
            RedisHealthService.RedisHealthStatus status = redisHealthService.getHealthStatus();
            
            HttpStatus httpStatus = switch (status.getOverallStatus()) {
                case UP -> HttpStatus.OK;
                case DEGRADED -> HttpStatus.PARTIAL_CONTENT;
                case DOWN -> HttpStatus.SERVICE_UNAVAILABLE;
            };
            
            return ResponseEntity.status(httpStatus).body(status);
            
        } catch (Exception e) {
            logger.error("Error retrieving Redis health status", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @GetMapping("/health/simple")
    public ResponseEntity<Map<String, Object>> getSimpleHealth() {
        try {
            RedisHealthService.RedisHealthStatus status = redisHealthService.getHealthStatus();
            
            Map<String, Object> response = new HashMap<>();
            response.put("status", status.getOverallStatus().toString());
            response.put("timestamp", status.getTimestamp());
            response.put("active_locks", status.getActiveLocks());
            
            if (status.getErrorMessage() != null) {
                response.put("error", status.getErrorMessage());
            }
            
            HttpStatus httpStatus = status.getOverallStatus() == RedisHealthService.HealthStatus.UP 
                ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
                
            return ResponseEntity.status(httpStatus).body(response);
            
        } catch (Exception e) {
            logger.error("Error retrieving simple Redis health status", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("status", "ERROR");
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @GetMapping("/locks/active")
    public ResponseEntity<Map<String, Object>> getActiveLocks() {
        try {
            Set<String> activeLocks = redisLockEventService.getActiveLocks();
            
            Map<String, Object> response = new HashMap<>();
            response.put("active_locks", activeLocks);
            response.put("count", activeLocks.size());
            response.put("timestamp", java.time.LocalDateTime.now());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error retrieving active locks", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @GetMapping("/connection/test")
    public ResponseEntity<Map<String, Object>> testConnection() {
        try {
            boolean connected = redisLockEventService.isConnected();
            
            Map<String, Object> response = new HashMap<>();
            response.put("connected", connected);
            response.put("timestamp", java.time.LocalDateTime.now());
            response.put("status", connected ? "OK" : "FAILED");
            
            HttpStatus status = connected ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
            return ResponseEntity.status(status).body(response);
            
        } catch (Exception e) {
            logger.error("Error testing Redis connection", e);
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("connected", false);
            errorResponse.put("error", e.getMessage());
            errorResponse.put("status", "ERROR");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @PostMapping("/metrics/{metricName}")
    public ResponseEntity<Map<String, String>> recordMetric(
            @PathVariable String metricName,
            @RequestBody Map<String, Object> metricData) {
        try {
            Object value = metricData.get("value");
            if (value == null) {
                Map<String, String> errorResponse = new HashMap<>();
                errorResponse.put("error", "Missing 'value' in request body");
                return ResponseEntity.badRequest().body(errorResponse);
            }
            
            redisHealthService.recordMetric(metricName, value);
            
            Map<String, String> response = new HashMap<>();
            response.put("status", "recorded");
            response.put("metric", metricName);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error recording metric: " + metricName, e);
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    @GetMapping("/metrics/{metricName}")
    public ResponseEntity<Map<String, Object>> getMetric(@PathVariable String metricName) {
        try {
            Map<String, Object> metric = redisHealthService.getMetric(metricName);
            
            if (metric.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("metric", metricName);
            response.put("data", metric);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error retrieving metric: " + metricName, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}