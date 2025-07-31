package com.tiptech.tipqaweb.alerting;

import com.tiptech.tipqaweb.logging.StructuredLogger;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.Timer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.Duration;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Comprehensive alerting service for the TIP application.
 * Monitors system health, performance metrics, and business events
 * to generate alerts for critical issues.
 */
@Service
public class AlertService {

    private final StructuredLogger structuredLogger;
    private final MeterRegistry meterRegistry;
    private final ScheduledExecutorService alertExecutor;
    
    // Alert metrics
    private final Counter alertsGenerated;
    private final Counter alertsResolved;
    private final Timer alertProcessingTime;
    
    // Alert tracking
    private final ConcurrentMap<String, Alert> activeAlerts;
    private final ConcurrentMap<String, AlertRule> alertRules;
    private final List<AlertChannel> alertChannels;
    
    // Configuration
    @Value("${tip.alerting.enabled:true}")
    private boolean alertingEnabled;
    
    @Value("${tip.alerting.max.alerts.per.minute:10}")
    private int maxAlertsPerMinute;

    public AlertService(StructuredLogger structuredLogger, MeterRegistry meterRegistry) {
        this.structuredLogger = structuredLogger;
        this.meterRegistry = meterRegistry;
        this.alertExecutor = Executors.newScheduledThreadPool(2);
        this.activeAlerts = new ConcurrentHashMap<>();
        this.alertRules = new ConcurrentHashMap<>();
        this.alertChannels = new ArrayList<>();
        
        // Initialize metrics
        this.alertsGenerated = Counter.builder("tip.alerts.generated")
            .description("Number of alerts generated")
            .register(meterRegistry);
            
        this.alertsResolved = Counter.builder("tip.alerts.resolved")
            .description("Number of alerts resolved")
            .register(meterRegistry);
            
        this.alertProcessingTime = Timer.builder("tip.alerts.processing.time")
            .description("Time to process and send alerts")
            .register(meterRegistry);
        
        // Initialize default alert rules
        initializeDefaultAlertRules();
        
        // Start alert processing
        startAlertProcessing();
    }

    /**
     * Triggers an alert based on event data
     */
    public void triggerAlert(AlertType alertType, String title, String description, 
                           AlertSeverity severity, Map<String, Object> context) {
        
        if (!alertingEnabled) {
            return;
        }
        
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            String alertId = generateAlertId(alertType, context);
            
            // Check if alert already exists and is active
            Alert existingAlert = activeAlerts.get(alertId);
            if (existingAlert != null && !existingAlert.isResolved()) {
                // Update existing alert count and last occurrence
                existingAlert.incrementOccurrenceCount();
                return;
            }
            
            // Create new alert
            Alert alert = new Alert(
                alertId,
                alertType,
                title,
                description,
                severity,
                LocalDateTime.now(),
                context
            );
            
            // Check alert rules
            AlertRule rule = alertRules.get(alertType.name());
            if (rule != null && !rule.shouldTrigger(alert, context)) {
                return;
            }
            
            // Store alert
            activeAlerts.put(alertId, alert);
            
            // Send alert through configured channels
            sendAlert(alert);
            
            // Update metrics
            alertsGenerated.increment(
                io.micrometer.core.instrument.Tags.of(
                    "type", alertType.name(),
                    "severity", severity.name()
                )
            );
            
            // Log alert generation
            Map<String, Object> logData = new HashMap<>();
            logData.put("alertId", alertId);
            logData.put("alertType", alertType.name());
            logData.put("severity", severity.name());
            logData.put("title", title);
            
            structuredLogger.warn("ALERT_GENERATED", 
                String.format("Alert generated: %s - %s", alertType.name(), title), 
                logData);
                
        } finally {
            sample.stop(alertProcessingTime);
        }
    }

    /**
     * Resolves an active alert
     */
    public void resolveAlert(String alertId, String resolution, String resolvedBy) {
        Alert alert = activeAlerts.get(alertId);
        if (alert != null && !alert.isResolved()) {
            alert.resolve(resolution, resolvedBy);
            
            // Update metrics
            alertsResolved.increment(
                io.micrometer.core.instrument.Tags.of(
                    "type", alert.getType().name(),
                    "severity", alert.getSeverity().name()
                )
            );
            
            // Log resolution
            Map<String, Object> logData = new HashMap<>();
            logData.put("alertId", alertId);
            logData.put("resolution", resolution);
            logData.put("resolvedBy", resolvedBy);
            logData.put("durationMs", alert.getDurationMs());
            
            structuredLogger.info("ALERT_RESOLVED", 
                String.format("Alert resolved: %s by %s", alertId, resolvedBy), 
                logData);
        }
    }

    /**
     * Gets all active alerts
     */
    public List<Alert> getActiveAlerts() {
        return activeAlerts.values().stream()
            .filter(alert -> !alert.isResolved())
            .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
            .collect(java.util.stream.Collectors.toList());
    }

    /**
     * Gets alerts by severity
     */
    public List<Alert> getAlertsBySeverity(AlertSeverity severity) {
        return activeAlerts.values().stream()
            .filter(alert -> !alert.isResolved() && alert.getSeverity() == severity)
            .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
            .collect(java.util.stream.Collectors.toList());
    }

    /**
     * Adds an alert channel for notifications
     */
    public void addAlertChannel(AlertChannel channel) {
        alertChannels.add(channel);
    }

    /**
     * Configures an alert rule
     */
    public void configureAlertRule(AlertType alertType, AlertRule rule) {
        alertRules.put(alertType.name(), rule);
    }

    /**
     * System health check alerts
     */
    public void checkSystemHealth() {
        // WebSocket connection health
        checkWebSocketHealth();
        
        // Database connection health
        checkDatabaseHealth();
        
        // Redis health
        checkRedisHealth();
        
        // Lock contention monitoring
        checkLockContention();
        
        // Performance monitoring
        checkPerformanceMetrics();
    }

    /**
     * Initializes default alert rules
     */
    private void initializeDefaultAlertRules() {
        // High lock contention rule
        alertRules.put(AlertType.HIGH_LOCK_CONTENTION.name(), 
            new ThresholdAlertRule("lockContentionLevel", 0.8, Duration.ofMinutes(5)));
        
        // WebSocket connection failure rule
        alertRules.put(AlertType.WEBSOCKET_CONNECTION_FAILURE.name(), 
            new CountAlertRule("connectionFailures", 10, Duration.ofMinutes(1)));
        
        // Database connection failure rule
        alertRules.put(AlertType.DATABASE_CONNECTION_FAILURE.name(), 
            new CountAlertRule("dbConnectionFailures", 5, Duration.ofMinutes(1)));
        
        // Performance degradation rule
        alertRules.put(AlertType.PERFORMANCE_DEGRADATION.name(), 
            new ThresholdAlertRule("averageResponseTime", 5000.0, Duration.ofMinutes(5)));
    }

    /**
     * Starts the alert processing scheduler
     */
    private void startAlertProcessing() {
        // Periodic system health checks
        alertExecutor.scheduleWithFixedDelay(
            this::checkSystemHealth, 
            1, 5, TimeUnit.MINUTES
        );
        
        // Alert cleanup (remove old resolved alerts)
        alertExecutor.scheduleWithFixedDelay(
            this::cleanupOldAlerts, 
            1, 1, TimeUnit.HOURS
        );
    }

    /**
     * Checks WebSocket system health
     */
    private void checkWebSocketHealth() {
        // This would integrate with WebSocketMetrics
        // For now, create a placeholder check
        int activeConnections = getActiveWebSocketConnections();
        double failureRate = getWebSocketFailureRate();
        
        if (failureRate > 0.1) { // 10% failure rate threshold
            Map<String, Object> context = new HashMap<>();
            context.put("failureRate", failureRate);
            context.put("activeConnections", activeConnections);
            
            triggerAlert(
                AlertType.WEBSOCKET_CONNECTION_FAILURE,
                "High WebSocket Connection Failure Rate",
                String.format("WebSocket failure rate is %.2f%% with %d active connections", 
                             failureRate * 100, activeConnections),
                AlertSeverity.HIGH,
                context
            );
        }
    }

    /**
     * Checks database connection health
     */
    private void checkDatabaseHealth() {
        // Placeholder for database health check
        boolean isDatabaseHealthy = checkDatabaseConnectivity();
        
        if (!isDatabaseHealthy) {
            triggerAlert(
                AlertType.DATABASE_CONNECTION_FAILURE,
                "Database Connectivity Issue",
                "Unable to establish database connection",
                AlertSeverity.CRITICAL,
                new HashMap<>()
            );
        }
    }

    /**
     * Checks Redis health
     */
    private void checkRedisHealth() {
        // Placeholder for Redis health check
        boolean isRedisHealthy = checkRedisConnectivity();
        
        if (!isRedisHealthy) {
            triggerAlert(
                AlertType.REDIS_CONNECTION_FAILURE,
                "Redis Connectivity Issue",
                "Unable to connect to Redis for pub/sub operations",
                AlertSeverity.HIGH,
                new HashMap<>()
            );
        }
    }

    /**
     * Checks lock contention levels
     */
    private void checkLockContention() {
        double contentionLevel = getCurrentLockContentionLevel();
        
        if (contentionLevel > 0.8) {
            Map<String, Object> context = new HashMap<>();
            context.put("contentionLevel", contentionLevel);
            
            triggerAlert(
                AlertType.HIGH_LOCK_CONTENTION,
                "High Record Lock Contention",
                String.format("Lock contention level is %.2f", contentionLevel),
                AlertSeverity.MEDIUM,
                context
            );
        }
    }

    /**
     * Checks performance metrics
     */
    private void checkPerformanceMetrics() {
        double avgResponseTime = getAverageResponseTime();
        
        if (avgResponseTime > 5000.0) { // 5 second threshold
            Map<String, Object> context = new HashMap<>();
            context.put("averageResponseTime", avgResponseTime);
            
            triggerAlert(
                AlertType.PERFORMANCE_DEGRADATION,
                "Performance Degradation Detected",
                String.format("Average response time is %.2fms", avgResponseTime),
                AlertSeverity.MEDIUM,
                context
            );
        }
    }

    /**
     * Sends alert through configured channels
     */
    private void sendAlert(Alert alert) {
        for (AlertChannel channel : alertChannels) {
            try {
                channel.sendAlert(alert);
            } catch (Exception e) {
                structuredLogger.error("ALERT_SEND_FAILED", 
                    "Failed to send alert through channel: " + channel.getClass().getSimpleName(), 
                    null, e);
            }
        }
    }

    /**
     * Generates a unique alert ID
     */
    private String generateAlertId(AlertType alertType, Map<String, Object> context) {
        return String.format("%s_%d", alertType.name(), 
                           Objects.hash(alertType, context.toString()));
    }

    /**
     * Cleans up old resolved alerts
     */
    private void cleanupOldAlerts() {
        LocalDateTime cutoff = LocalDateTime.now().minusHours(24);
        
        activeAlerts.entrySet().removeIf(entry -> {
            Alert alert = entry.getValue();
            return alert.isResolved() && alert.getResolvedAt().isBefore(cutoff);
        });
    }

    // Placeholder methods for health checks (would integrate with actual metrics)
    private int getActiveWebSocketConnections() { return 0; }
    private double getWebSocketFailureRate() { return 0.0; }
    private boolean checkDatabaseConnectivity() { return true; }
    private boolean checkRedisConnectivity() { return true; }
    private double getCurrentLockContentionLevel() { return 0.0; }
    private double getAverageResponseTime() { return 1000.0; }

    /**
     * Alert types enumeration
     */
    public enum AlertType {
        WEBSOCKET_CONNECTION_FAILURE,
        DATABASE_CONNECTION_FAILURE,
        REDIS_CONNECTION_FAILURE,
        HIGH_LOCK_CONTENTION,
        PERFORMANCE_DEGRADATION,
        SECURITY_VIOLATION,
        SYSTEM_ERROR,
        BUSINESS_RULE_VIOLATION
    }

    /**
     * Alert severity levels
     */
    public enum AlertSeverity {
        LOW, MEDIUM, HIGH, CRITICAL
    }
}