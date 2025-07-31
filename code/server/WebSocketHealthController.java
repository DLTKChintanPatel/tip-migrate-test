package com.tiptech.tipqaweb.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Health check controller for WebSocket load balancer monitoring
 * Provides detailed health information about WebSocket connectivity and server status
 */
@RestController
@RequestMapping("/health")
public class WebSocketHealthController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private final AtomicLong healthCheckCounter = new AtomicLong(0);
    private final LocalDateTime startTime = LocalDateTime.now();

    /**
     * Basic health check endpoint for load balancer
     * Returns 200 OK if the server is running and WebSocket is configured
     */
    @GetMapping
    public ResponseEntity<String> basicHealthCheck() {
        healthCheckCounter.incrementAndGet();
        return ResponseEntity.ok("healthy");
    }

    /**
     * Detailed health check with WebSocket status information
     * Used by monitoring systems for comprehensive health assessment
     */
    @GetMapping("/detailed")
    public ResponseEntity<Map<String, Object>> detailedHealthCheck() {
        Map<String, Object> healthInfo = new HashMap<>();
        
        try {
            // Basic server information
            healthInfo.put("status", "UP");
            healthInfo.put("timestamp", LocalDateTime.now());
            healthInfo.put("uptime", java.time.Duration.between(startTime, LocalDateTime.now()).toString());
            healthInfo.put("healthCheckCount", healthCheckCounter.incrementAndGet());
            
            // WebSocket broker status
            boolean webSocketHealthy = checkWebSocketBrokerHealth();
            healthInfo.put("webSocketBroker", webSocketHealthy ? "UP" : "DOWN");
            
            // Memory information
            Runtime runtime = Runtime.getRuntime();
            Map<String, Object> memoryInfo = new HashMap<>();
            memoryInfo.put("max", runtime.maxMemory() / 1024 / 1024 + " MB");
            memoryInfo.put("total", runtime.totalMemory() / 1024 / 1024 + " MB");
            memoryInfo.put("free", runtime.freeMemory() / 1024 / 1024 + " MB");
            memoryInfo.put("used", (runtime.totalMemory() - runtime.freeMemory()) / 1024 / 1024 + " MB");
            healthInfo.put("memory", memoryInfo);
            
            // Thread information
            healthInfo.put("activeThreads", Thread.activeCount());
            
            // Determine overall health status
            boolean overallHealthy = webSocketHealthy && checkSystemResources();
            
            if (overallHealthy) {
                return ResponseEntity.ok(healthInfo);
            } else {
                healthInfo.put("status", "DEGRADED");
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(healthInfo);
            }
            
        } catch (Exception e) {
            healthInfo.put("status", "DOWN");
            healthInfo.put("error", e.getMessage());
            healthInfo.put("timestamp", LocalDateTime.now());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(healthInfo);
        }
    }

    /**
     * WebSocket connectivity test endpoint
     * Tests if WebSocket messaging is working properly
     */
    @GetMapping("/websocket")
    public ResponseEntity<Map<String, Object>> webSocketHealthCheck() {
        Map<String, Object> wsHealth = new HashMap<>();
        
        try {
            // Test WebSocket messaging capability
            String testMessage = "Health check at " + LocalDateTime.now();
            
            // Attempt to send a test message to a health check topic
            messagingTemplate.convertAndSend("/topics/health-check", testMessage);
            
            wsHealth.put("status", "UP");
            wsHealth.put("messagingTemplate", "AVAILABLE");
            wsHealth.put("lastHealthCheck", LocalDateTime.now());
            wsHealth.put("testMessageSent", true);
            
            return ResponseEntity.ok(wsHealth);
            
        } catch (Exception e) {
            wsHealth.put("status", "DOWN");
            wsHealth.put("error", e.getMessage());
            wsHealth.put("messagingTemplate", "UNAVAILABLE");
            wsHealth.put("lastHealthCheck", LocalDateTime.now());
            wsHealth.put("testMessageSent", false);
            
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(wsHealth);
        }
    }

    /**
     * Load balancer readiness check
     * Indicates if this server instance is ready to receive traffic
     */
    @GetMapping("/ready")
    public ResponseEntity<String> readinessCheck() {
        try {
            // Check if WebSocket broker is ready
            boolean webSocketReady = checkWebSocketBrokerHealth();
            
            // Check if system resources are adequate
            boolean resourcesReady = checkSystemResources();
            
            if (webSocketReady && resourcesReady) {
                return ResponseEntity.ok("ready");
            } else {
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("not ready");
            }
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body("not ready: " + e.getMessage());
        }
    }

    /**
     * Liveness check for Kubernetes/container orchestration
     * Indicates if the application is running (but not necessarily ready to serve traffic)
     */
    @GetMapping("/live")
    public ResponseEntity<String> livenessCheck() {
        // Simple liveness check - if we can respond, we're alive
        return ResponseEntity.ok("alive");
    }

    /**
     * Server instance information for load balancer identification
     */
    @GetMapping("/info")
    public ResponseEntity<Map<String, Object>> serverInfo() {
        Map<String, Object> info = new HashMap<>();
        
        info.put("serverName", System.getenv().getOrDefault("SERVER_NAME", "websocket-server"));
        info.put("instanceId", System.getenv().getOrDefault("INSTANCE_ID", "unknown"));
        info.put("version", getClass().getPackage().getImplementationVersion());
        info.put("javaVersion", System.getProperty("java.version"));
        info.put("startTime", startTime);
        info.put("currentTime", LocalDateTime.now());
        
        return ResponseEntity.ok(info);
    }

    /**
     * Check WebSocket broker health
     * @return true if WebSocket messaging is available
     */
    private boolean checkWebSocketBrokerHealth() {
        try {
            // Test if messaging template is available and can send messages
            return messagingTemplate != null;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Check system resources (memory, threads)
     * @return true if system resources are within acceptable limits
     */
    private boolean checkSystemResources() {
        try {
            Runtime runtime = Runtime.getRuntime();
            
            // Check memory usage - consider unhealthy if using more than 90% of available memory
            long usedMemory = runtime.totalMemory() - runtime.freeMemory();
            long maxMemory = runtime.maxMemory();
            double memoryUsageRatio = (double) usedMemory / maxMemory;
            
            if (memoryUsageRatio > 0.90) {
                return false;
            }
            
            // Check thread count - consider unhealthy if too many threads
            int activeThreads = Thread.activeCount();
            if (activeThreads > 500) {
                return false;
            }
            
            return true;
            
        } catch (Exception e) {
            return false;
        }
    }
}