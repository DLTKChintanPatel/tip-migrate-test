package com.tiptech.tipqaweb.redis;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Redis Health Controller for TIP QA System
 * 
 * Provides health check and monitoring endpoints for the Redis infrastructure.
 * These endpoints can be used by monitoring systems, load balancers, and
 * administrative tools to check the health of the record lock system.
 * 
 * Endpoints:
 * - GET /api/redis/health - Comprehensive health status
 * - GET /api/redis/health/simple - Simple up/down status
 * - GET /api/redis/metrics - Performance metrics
 */
@RestController
@RequestMapping("/api/redis")
@CrossOrigin(origins = "*")
public class RedisHealthController {
    
    private static final Logger logger = LogManager.getLogger(RedisHealthController.class);
    
    @Autowired
    private RedisHealthService healthService;
    
    /**
     * Comprehensive health check endpoint
     * Returns detailed health information about Redis infrastructure
     */
    @GetMapping("/health")
    public ResponseEntity<RedisHealthService.HealthStatus> getHealth() {
        logger.debug("Redis health check requested");
        
        try {
            RedisHealthService.HealthStatus health = healthService.getHealthStatus();
            
            // Determine HTTP status based on health level
            HttpStatus httpStatus;
            switch (health.getOverallHealth()) {
                case HEALTHY:
                case WARNING:
                    httpStatus = HttpStatus.OK;
                    break;
                case DEGRADED:
                    httpStatus = HttpStatus.PARTIAL_CONTENT;
                    break;
                case CRITICAL:
                default:
                    httpStatus = HttpStatus.SERVICE_UNAVAILABLE;
                    break;
            }
            
            return ResponseEntity.status(httpStatus).body(health);
            
        } catch (Exception e) {
            logger.error("Error during health check: {}", e.getMessage(), e);
            
            // Create a critical health status for errors
            RedisHealthService.HealthStatus errorStatus = new RedisHealthService.HealthStatus();
            errorStatus.setConnected(false);
            errorStatus.setOverallHealth(RedisHealthService.HealthStatus.HealthLevel.CRITICAL);
            errorStatus.setError("Health check failed: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorStatus);
        }
    }
    
    /**
     * Simple health check endpoint
     * Returns basic up/down status for load balancers
     */
    @GetMapping("/health/simple")
    public ResponseEntity<String> getSimpleHealth() {
        logger.debug("Simple Redis health check requested");
        
        try {
            RedisHealthService.HealthStatus health = healthService.getHealthStatus();
            
            if (health.isConnected() && 
                health.getOverallHealth() != RedisHealthService.HealthStatus.HealthLevel.CRITICAL) {
                return ResponseEntity.ok("UP");
            } else {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("DOWN");
            }
            
        } catch (Exception e) {
            logger.error("Error during simple health check: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("ERROR");
        }
    }
    
    /**
     * Metrics endpoint
     * Returns performance and operational metrics
     */
    @GetMapping("/metrics")
    public ResponseEntity<Map<String, Object>> getMetrics() {
        logger.debug("Redis metrics requested");
        
        try {
            Map<String, Object> metrics = healthService.getMetrics();
            return ResponseEntity.ok(metrics);
            
        } catch (Exception e) {
            logger.error("Error retrieving Redis metrics: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Failed to retrieve metrics: " + e.getMessage()));
        }
    }
    
    /**
     * Configuration info endpoint
     * Returns Redis configuration information (non-sensitive)
     */
    @GetMapping("/info")
    public ResponseEntity<Map<String, Object>> getInfo() {
        logger.debug("Redis configuration info requested");
        
        try {
            RedisHealthService.HealthStatus health = healthService.getHealthStatus();
            
            Map<String, Object> info = Map.of(
                "connected", health.isConnected(),
                "redis_version", health.getRedisVersion() != null ? health.getRedisVersion() : "unknown",
                "redis_mode", health.getRedisMode() != null ? health.getRedisMode() : "unknown",
                "pub_sub_enabled", health.isPubSubWorking(),
                "connection_pool_active", health.isConnectionPoolActive(),
                "record_lock_system", "enabled",
                "supported_operations", new String[]{"acquire_lock", "release_lock", "check_lock", "refresh_lock"}
            );
            
            return ResponseEntity.ok(info);
            
        } catch (Exception e) {
            logger.error("Error retrieving Redis info: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Failed to retrieve info: " + e.getMessage()));
        }
    }
}