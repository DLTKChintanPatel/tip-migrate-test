package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.monitoring.WebSocketMetrics;
import com.tiptech.tipqaweb.monitoring.LockMetricsService;
import com.tiptech.tipqaweb.monitoring.RedisMetricsCollector;
import com.tiptech.tipqaweb.alerting.AlertService;
import com.tiptech.tipqaweb.alerting.Alert;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST controller for the TIP monitoring dashboard.
 * Provides endpoints for retrieving system metrics, alerts, and health information.
 */
@RestController
@RequestMapping("/api/monitoring")
@CrossOrigin(origins = "*")
public class MonitoringDashboardController {

    private final WebSocketMetrics webSocketMetrics;
    private final LockMetricsService lockMetricsService;
    private final RedisMetricsCollector redisMetricsCollector;
    private final AlertService alertService;

    @Autowired
    public MonitoringDashboardController(
            WebSocketMetrics webSocketMetrics,
            LockMetricsService lockMetricsService,
            RedisMetricsCollector redisMetricsCollector,
            AlertService alertService) {
        this.webSocketMetrics = webSocketMetrics;
        this.lockMetricsService = lockMetricsService;
        this.redisMetricsCollector = redisMetricsCollector;
        this.alertService = alertService;
    }

    /**
     * Gets overall system health dashboard data
     */
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardData() {
        Map<String, Object> dashboardData = new HashMap<>();
        
        // WebSocket metrics
        WebSocketMetrics.WebSocketHealthSummary wsHealth = webSocketMetrics.getHealthSummary();
        dashboardData.put("webSocket", Map.of(
            "activeConnections", wsHealth.activeConnections,
            "totalConnections", wsHealth.totalConnections,
            "connectionFailures", wsHealth.connectionFailures,
            "messagesSent", wsHealth.messagesSent,
            "messagesReceived", wsHealth.messagesReceived,
            "messageFailures", wsHealth.messageFailures
        ));
        
        // Lock system metrics
        LockMetricsService.LockSystemHealth lockHealth = lockMetricsService.getSystemHealth();
        dashboardData.put("locks", Map.of(
            "activeLocks", lockHealth.activeLocks,
            "totalAcquired", lockHealth.totalAcquired,
            "totalFailed", lockHealth.totalFailed,
            "totalReleased", lockHealth.totalReleased,
            "contentionLevel", lockHealth.contentionLevel,
            "averageLockDuration", lockHealth.averageLockDuration
        ));
        
        // Redis metrics
        RedisMetricsCollector.RedisHealthSummary redisHealth = redisMetricsCollector.getHealthSummary();
        dashboardData.put("redis", Map.of(
            "activeConnections", redisHealth.activeConnections,
            "totalConnections", redisHealth.totalConnections,
            "connectionFailures", redisHealth.connectionFailures,
            "messagesPublished", redisHealth.messagesPublished,
            "messagesConsumed", redisHealth.messagesConsumed,
            "activeChannels", redisHealth.activeChannels
        ));
        
        // Active alerts
        List<Alert> activeAlerts = alertService.getActiveAlerts();
        dashboardData.put("alerts", Map.of(
            "total", activeAlerts.size(),
            "critical", activeAlerts.stream().mapToInt(a -> a.getSeverity() == AlertService.AlertSeverity.CRITICAL ? 1 : 0).sum(),
            "high", activeAlerts.stream().mapToInt(a -> a.getSeverity() == AlertService.AlertSeverity.HIGH ? 1 : 0).sum(),
            "medium", activeAlerts.stream().mapToInt(a -> a.getSeverity() == AlertService.AlertSeverity.MEDIUM ? 1 : 0).sum(),
            "low", activeAlerts.stream().mapToInt(a -> a.getSeverity() == AlertService.AlertSeverity.LOW ? 1 : 0).sum()
        ));
        
        // System status
        dashboardData.put("systemStatus", determineSystemStatus(wsHealth, lockHealth, redisHealth, activeAlerts));
        dashboardData.put("timestamp", System.currentTimeMillis());
        
        return ResponseEntity.ok(dashboardData);
    }

    /**
     * Gets detailed WebSocket metrics
     */
    @GetMapping("/websocket")
    public ResponseEntity<WebSocketMetrics.WebSocketHealthSummary> getWebSocketMetrics() {
        return ResponseEntity.ok(webSocketMetrics.getHealthSummary());
    }

    /**
     * Gets detailed lock system metrics
     */
    @GetMapping("/locks")
    public ResponseEntity<Map<String, Object>> getLockMetrics() {
        Map<String, Object> lockData = new HashMap<>();
        
        // System-wide lock metrics
        LockMetricsService.LockSystemHealth systemHealth = lockMetricsService.getSystemHealth();
        lockData.put("systemHealth", systemHealth);
        
        // Active lock sessions
        List<LockMetricsService.LockSession> activeSessions = lockMetricsService.getActiveLockSessions();
        lockData.put("activeSessions", activeSessions);
        
        // Module-specific statistics
        String[] modules = {"NC", "IP", "RI", "GT", "CA", "AM", "SFE", "DM"};
        Map<String, LockMetricsService.LockModuleStats> moduleStats = new HashMap<>();
        for (String module : modules) {
            moduleStats.put(module, lockMetricsService.getModuleStats(module));
        }
        lockData.put("moduleStats", moduleStats);
        
        return ResponseEntity.ok(lockData);
    }

    /**
     * Gets detailed Redis metrics
     */
    @GetMapping("/redis")
    public ResponseEntity<Map<String, Object>> getRedisMetrics() {
        Map<String, Object> redisData = new HashMap<>();
        
        // Redis health summary
        RedisMetricsCollector.RedisHealthSummary healthSummary = redisMetricsCollector.getHealthSummary();
        redisData.put("healthSummary", healthSummary);
        
        // Channel statistics
        Map<String, RedisMetricsCollector.ChannelStats> channelStats = redisMetricsCollector.getChannelStatistics();
        redisData.put("channelStats", channelStats);
        
        return ResponseEntity.ok(redisData);
    }

    /**
     * Gets all active alerts
     */
    @GetMapping("/alerts")
    public ResponseEntity<List<Alert>> getActiveAlerts() {
        return ResponseEntity.ok(alertService.getActiveAlerts());
    }

    /**
     * Gets alerts by severity
     */
    @GetMapping("/alerts/{severity}")
    public ResponseEntity<List<Alert>> getAlertsBySeverity(@PathVariable String severity) {
        try {
            AlertService.AlertSeverity alertSeverity = AlertService.AlertSeverity.valueOf(severity.toUpperCase());
            return ResponseEntity.ok(alertService.getAlertsBySeverity(alertSeverity));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Resolves an alert
     */
    @PostMapping("/alerts/{alertId}/resolve")
    public ResponseEntity<Void> resolveAlert(
            @PathVariable String alertId,
            @RequestBody Map<String, String> request) {
        
        String resolution = request.get("resolution");
        String resolvedBy = request.get("resolvedBy");
        
        if (resolution == null || resolvedBy == null) {
            return ResponseEntity.badRequest().build();
        }
        
        alertService.resolveAlert(alertId, resolution, resolvedBy);
        return ResponseEntity.ok().build();
    }

    /**
     * Gets system health status
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> getSystemHealth() {
        Map<String, Object> healthData = new HashMap<>();
        
        // Component health checks
        healthData.put("webSocket", isWebSocketHealthy());
        healthData.put("database", isDatabaseHealthy());
        healthData.put("redis", isRedisHealthy());
        healthData.put("locks", isLockSystemHealthy());
        
        // Overall system status
        boolean allHealthy = (boolean) healthData.get("webSocket") && 
                           (boolean) healthData.get("database") && 
                           (boolean) healthData.get("redis") && 
                           (boolean) healthData.get("locks");
        
        healthData.put("status", allHealthy ? "HEALTHY" : "DEGRADED");
        healthData.put("timestamp", System.currentTimeMillis());
        
        return ResponseEntity.ok(healthData);
    }

    /**
     * Gets performance metrics
     */
    @GetMapping("/performance")
    public ResponseEntity<Map<String, Object>> getPerformanceMetrics() {
        Map<String, Object> performanceData = new HashMap<>();
        
        // WebSocket performance
        WebSocketMetrics.WebSocketHealthSummary wsHealth = webSocketMetrics.getHealthSummary();
        double wsErrorRate = wsHealth.totalConnections > 0 ? 
            wsHealth.connectionFailures / wsHealth.totalConnections : 0.0;
        
        performanceData.put("webSocket", Map.of(
            "errorRate", wsErrorRate,
            "activeConnections", wsHealth.activeConnections,
            "messagesThroughput", wsHealth.messagesSent + wsHealth.messagesReceived
        ));
        
        // Lock system performance
        LockMetricsService.LockSystemHealth lockHealth = lockMetricsService.getSystemHealth();
        double lockErrorRate = lockHealth.totalAcquired > 0 ? 
            lockHealth.totalFailed / lockHealth.totalAcquired : 0.0;
        
        performanceData.put("locks", Map.of(
            "errorRate", lockErrorRate,
            "contentionLevel", lockHealth.contentionLevel,
            "averageDuration", lockHealth.averageLockDuration,
            "activeLocks", lockHealth.activeLocks
        ));
        
        // Redis performance
        RedisMetricsCollector.RedisHealthSummary redisHealth = redisMetricsCollector.getHealthSummary();
        double redisErrorRate = redisHealth.totalConnections > 0 ? 
            redisHealth.connectionFailures / redisHealth.totalConnections : 0.0;
        
        performanceData.put("redis", Map.of(
            "errorRate", redisErrorRate,
            "messagesThroughput", redisHealth.messagesPublished + redisHealth.messagesConsumed,
            "activeChannels", redisHealth.activeChannels
        ));
        
        return ResponseEntity.ok(performanceData);
    }

    /**
     * Triggers a test alert (for testing purposes)
     */
    @PostMapping("/test-alert")
    public ResponseEntity<Void> triggerTestAlert(@RequestBody Map<String, String> request) {
        String alertType = request.get("type");
        String severity = request.get("severity");
        
        try {
            AlertService.AlertType type = AlertService.AlertType.valueOf(alertType.toUpperCase());
            AlertService.AlertSeverity sev = AlertService.AlertSeverity.valueOf(severity.toUpperCase());
            
            alertService.triggerAlert(
                type,
                "Test Alert",
                "This is a test alert generated from the monitoring dashboard",
                sev,
                Map.of("test", true, "timestamp", System.currentTimeMillis())
            );
            
            return ResponseEntity.ok().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Determines overall system status based on component health
     */
    private String determineSystemStatus(
            WebSocketMetrics.WebSocketHealthSummary wsHealth,
            LockMetricsService.LockSystemHealth lockHealth,
            RedisMetricsCollector.RedisHealthSummary redisHealth,
            List<Alert> activeAlerts) {
        
        // Check for critical alerts
        boolean hasCriticalAlerts = activeAlerts.stream()
            .anyMatch(alert -> alert.getSeverity() == AlertService.AlertSeverity.CRITICAL);
        
        if (hasCriticalAlerts) {
            return "CRITICAL";
        }
        
        // Check component health
        boolean wsHealthy = wsHealth.connectionFailures / Math.max(wsHealth.totalConnections, 1) < 0.1;
        boolean redisHealthy = redisHealth.connectionFailures / Math.max(redisHealth.totalConnections, 1) < 0.1;
        boolean locksHealthy = lockHealth.contentionLevel < 0.8;
        
        if (wsHealthy && redisHealthy && locksHealthy) {
            return "HEALTHY";
        } else {
            return "DEGRADED";
        }
    }

    // Health check methods (would integrate with actual health indicators)
    private boolean isWebSocketHealthy() {
        WebSocketMetrics.WebSocketHealthSummary health = webSocketMetrics.getHealthSummary();
        return health.connectionFailures / Math.max(health.totalConnections, 1) < 0.1;
    }
    
    private boolean isDatabaseHealthy() {
        // Placeholder - would implement actual database health check
        return true;
    }
    
    private boolean isRedisHealthy() {
        RedisMetricsCollector.RedisHealthSummary health = redisMetricsCollector.getHealthSummary();
        return health.connectionFailures / Math.max(health.totalConnections, 1) < 0.1;
    }
    
    private boolean isLockSystemHealthy() {
        LockMetricsService.LockSystemHealth health = lockMetricsService.getSystemHealth();
        return health.contentionLevel < 0.8;
    }
}