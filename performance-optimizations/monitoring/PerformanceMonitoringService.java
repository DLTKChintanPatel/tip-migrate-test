/**
 * Performance Monitoring and Alerting Service
 * Provides comprehensive monitoring of lock system performance with intelligent alerting
 */
package com.tiptech.tipqaweb.performance.monitoring;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.Timer;
import io.micrometer.core.instrument.Gauge;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;
import java.time.LocalDateTime;
import java.time.Duration;

@Service
public class PerformanceMonitoringService {
    
    private static final Logger logger = LoggerFactory.getLogger(PerformanceMonitoringService.class);
    
    @Autowired
    private MeterRegistry meterRegistry;
    
    // Performance metrics
    private final Counter lockAcquisitions;
    private final Counter lockReleases;
    private final Counter lockConflicts;
    private final Counter cacheHits;
    private final Counter cacheMisses;
    private final Timer lockAcquisitionTime;
    private final Timer databaseQueryTime;
    private final Timer webSocketMessageTime;
    
    // Real-time monitoring data
    private final Map<String, PerformanceSnapshot> modulePerformance = new ConcurrentHashMap<>();
    private final List<AlertRule> alertRules = new ArrayList<>();
    private final AtomicLong totalLockOperations = new AtomicLong(0);
    
    // Alert thresholds
    private static final double HIGH_LOCK_CONTENTION_THRESHOLD = 0.8;
    private static final long HIGH_RESPONSE_TIME_THRESHOLD_MS = 1000;
    private static final double LOW_CACHE_HIT_RATIO_THRESHOLD = 0.7;
    private static final int HIGH_CONCURRENT_USERS_THRESHOLD = 100;
    
    public PerformanceMonitoringService(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
        this.lockAcquisitions = Counter.builder("lock.acquisitions").register(meterRegistry);
        this.lockReleases = Counter.builder("lock.releases").register(meterRegistry);
        this.lockConflicts = Counter.builder("lock.conflicts").register(meterRegistry);
        this.cacheHits = Counter.builder("cache.hits").register(meterRegistry);
        this.cacheMisses = Counter.builder("cache.misses").register(meterRegistry);
        this.lockAcquisitionTime = Timer.builder("lock.acquisition.time").register(meterRegistry);
        this.databaseQueryTime = Timer.builder("database.query.time").register(meterRegistry);
        this.webSocketMessageTime = Timer.builder("websocket.message.time").register(meterRegistry);
        
        initializeAlertRules();
        setupGauges();
    }
    
    /**
     * Record lock acquisition metrics
     */
    public void recordLockAcquisition(String moduleName, long durationMs, boolean successful) {
        lockAcquisitions.increment();
        lockAcquisitionTime.record(Duration.ofMillis(durationMs));
        
        if (!successful) {
            lockConflicts.increment();
        }
        
        updateModulePerformance(moduleName, "lock_acquisition", durationMs, successful);
        totalLockOperations.incrementAndGet();
    }
    
    /**
     * Record lock release metrics
     */
    public void recordLockRelease(String moduleName, long durationMs) {
        lockReleases.increment();
        updateModulePerformance(moduleName, "lock_release", durationMs, true);
    }
    
    /**
     * Record cache performance metrics
     */
    public void recordCachePerformance(String moduleName, boolean hit, long durationMs) {
        if (hit) {
            cacheHits.increment();
        } else {
            cacheMisses.increment();
        }
        
        updateModulePerformance(moduleName, "cache_access", durationMs, hit);
    }
    
    /**
     * Record database query performance
     */
    public void recordDatabaseQuery(String queryType, long durationMs, boolean successful) {
        databaseQueryTime.record(Duration.ofMillis(durationMs));
        
        String metricName = "db_query_" + queryType;
        updateSystemPerformance(metricName, durationMs, successful);
        
        // Check for slow queries
        if (durationMs > HIGH_RESPONSE_TIME_THRESHOLD_MS) {
            triggerAlert(AlertType.SLOW_DATABASE_QUERY, 
                "Slow database query detected: " + queryType + " took " + durationMs + "ms");
        }
    }
    
    /**
     * Record WebSocket message performance
     */
    public void recordWebSocketMessage(String messageType, long durationMs, int batchSize) {
        webSocketMessageTime.record(Duration.ofMillis(durationMs));
        
        updateSystemPerformance("websocket_" + messageType, durationMs, true);
        
        // Track message batching efficiency
        meterRegistry.gauge("websocket.batch.size", batchSize);
    }
    
    /**
     * Update module-specific performance metrics
     */
    private void updateModulePerformance(String moduleName, String operation, long durationMs, boolean successful) {
        PerformanceSnapshot snapshot = modulePerformance.computeIfAbsent(moduleName, 
            k -> new PerformanceSnapshot(moduleName));
        
        snapshot.addMetric(operation, durationMs, successful);
        
        // Check for performance issues
        checkModulePerformanceAlerts(moduleName, snapshot);
    }
    
    /**
     * Update system-wide performance metrics
     */
    private void updateSystemPerformance(String metricName, long durationMs, boolean successful) {
        // Record custom metrics
        meterRegistry.timer(metricName).record(Duration.ofMillis(durationMs));
        
        if (!successful) {
            meterRegistry.counter(metricName + ".failures").increment();
        }
    }
    
    /**
     * Initialize alert rules for performance monitoring
     */
    private void initializeAlertRules() {
        alertRules.add(new AlertRule(AlertType.HIGH_LOCK_CONTENTION, 
            "Lock contention ratio exceeds threshold", this::checkLockContentionAlert));
        
        alertRules.add(new AlertRule(AlertType.LOW_CACHE_HIT_RATIO, 
            "Cache hit ratio below threshold", this::checkCacheHitRatioAlert));
        
        alertRules.add(new AlertRule(AlertType.HIGH_RESPONSE_TIME, 
            "Response time exceeds threshold", this::checkResponseTimeAlert));
        
        alertRules.add(new AlertRule(AlertType.HIGH_CONCURRENT_USERS, 
            "Concurrent user count exceeds threshold", this::checkConcurrentUsersAlert));
    }
    
    /**
     * Setup Micrometer gauges for real-time monitoring
     */
    private void setupGauges() {
        Gauge.builder("lock.total.operations")
            .register(meterRegistry, totalLockOperations, AtomicLong::get);
        
        Gauge.builder("lock.active.modules")
            .register(meterRegistry, modulePerformance, Map::size);
        
        Gauge.builder("lock.contention.ratio")
            .register(meterRegistry, this, this::calculateOverallContentionRatio);
        
        Gauge.builder("cache.hit.ratio")
            .register(meterRegistry, this, this::calculateCacheHitRatio);
    }
    
    /**
     * Scheduled performance monitoring and alerting
     */
    @Scheduled(fixedDelay = 30000) // Every 30 seconds
    public void monitorPerformance() {
        try {
            // Check all alert rules
            for (AlertRule rule : alertRules) {
                if (rule.getCheckFunction().get()) {
                    triggerAlert(rule.getType(), rule.getDescription());
                }
            }
            
            // Clean up old performance snapshots
            cleanupOldSnapshots();
            
            // Log performance summary
            logPerformanceSummary();
            
        } catch (Exception e) {
            logger.error("Error during performance monitoring", e);
        }
    }
    
    /**
     * Check for module-specific performance alerts
     */
    private void checkModulePerformanceAlerts(String moduleName, PerformanceSnapshot snapshot) {
        // Check lock contention for this module
        double contentionRatio = snapshot.getLockContentionRatio();
        if (contentionRatio > HIGH_LOCK_CONTENTION_THRESHOLD) {
            triggerAlert(AlertType.HIGH_LOCK_CONTENTION, 
                "High lock contention in module " + moduleName + ": " + 
                String.format("%.2f%%", contentionRatio * 100));
        }
        
        // Check average response time
        double avgResponseTime = snapshot.getAverageResponseTime();
        if (avgResponseTime > HIGH_RESPONSE_TIME_THRESHOLD_MS) {
            triggerAlert(AlertType.HIGH_RESPONSE_TIME, 
                "High response time in module " + moduleName + ": " + 
                String.format("%.0fms", avgResponseTime));
        }
    }
    
    /**
     * Alert check functions
     */
    private boolean checkLockContentionAlert() {
        return calculateOverallContentionRatio() > HIGH_LOCK_CONTENTION_THRESHOLD;
    }
    
    private boolean checkCacheHitRatioAlert() {
        return calculateCacheHitRatio() < LOW_CACHE_HIT_RATIO_THRESHOLD;
    }
    
    private boolean checkResponseTimeAlert() {
        return modulePerformance.values().stream()
            .anyMatch(snapshot -> snapshot.getAverageResponseTime() > HIGH_RESPONSE_TIME_THRESHOLD_MS);
    }
    
    private boolean checkConcurrentUsersAlert() {
        // This would need to be implemented based on actual user tracking
        return false; // Placeholder
    }
    
    /**
     * Calculate overall lock contention ratio
     */
    private double calculateOverallContentionRatio() {
        double totalConflicts = lockConflicts.count();
        double totalAcquisitions = lockAcquisitions.count();
        
        return totalAcquisitions > 0 ? totalConflicts / totalAcquisitions : 0.0;
    }
    
    /**
     * Calculate cache hit ratio
     */
    private double calculateCacheHitRatio() {
        double hits = cacheHits.count();
        double misses = cacheMisses.count();
        double total = hits + misses;
        
        return total > 0 ? hits / total : 1.0;
    }
    
    /**
     * Trigger performance alert
     */
    private void triggerAlert(AlertType type, String message) {
        PerformanceAlert alert = new PerformanceAlert();
        alert.setType(type);
        alert.setMessage(message);
        alert.setTimestamp(LocalDateTime.now());
        alert.setSeverity(determineSeverity(type));
        
        // Log alert
        logger.warn("PERFORMANCE ALERT [{}]: {}", type, message);
        
        // Send to monitoring system (implement based on your monitoring setup)
        sendToMonitoringSystem(alert);
        
        // Record alert metric
        meterRegistry.counter("performance.alerts", "type", type.name()).increment();
    }
    
    /**
     * Determine alert severity
     */
    private AlertSeverity determineSeverity(AlertType type) {
        switch (type) {
            case HIGH_LOCK_CONTENTION:
            case LOW_CACHE_HIT_RATIO:
                return AlertSeverity.HIGH;
            case HIGH_RESPONSE_TIME:
                return AlertSeverity.MEDIUM;
            case SLOW_DATABASE_QUERY:
                return AlertSeverity.MEDIUM;
            case HIGH_CONCURRENT_USERS:
                return AlertSeverity.LOW;
            default:
                return AlertSeverity.MEDIUM;
        }
    }
    
    /**
     * Send alert to monitoring system
     */
    private void sendToMonitoringSystem(PerformanceAlert alert) {
        // Implementation would depend on your monitoring infrastructure
        // e.g., send to Prometheus AlertManager, Datadog, New Relic, etc.
    }
    
    /**
     * Clean up old performance snapshots
     */
    private void cleanupOldSnapshots() {
        LocalDateTime cutoff = LocalDateTime.now().minusHours(1);
        
        modulePerformance.entrySet().removeIf(entry -> {
            PerformanceSnapshot snapshot = entry.getValue();
            return snapshot.getLastUpdated().isBefore(cutoff);
        });
    }
    
    /**
     * Log performance summary
     */
    private void logPerformanceSummary() {
        double contentionRatio = calculateOverallContentionRatio();
        double cacheHitRatio = calculateCacheHitRatio();
        long totalOps = totalLockOperations.get();
        
        logger.info("Performance Summary - Total Operations: {}, Contention Ratio: {:.2f}%, Cache Hit Ratio: {:.2f}%", 
            totalOps, contentionRatio * 100, cacheHitRatio * 100);
    }
    
    /**
     * Get performance dashboard data
     */
    public PerformanceDashboardData getDashboardData() {
        PerformanceDashboardData dashboard = new PerformanceDashboardData();
        dashboard.setTotalLockOperations(totalLockOperations.get());
        dashboard.setLockContentionRatio(calculateOverallContentionRatio());
        dashboard.setCacheHitRatio(calculateCacheHitRatio());
        dashboard.setActiveModules(modulePerformance.size());
        dashboard.setModulePerformance(new ArrayList<>(modulePerformance.values()));
        
        return dashboard;
    }
    
    /**
     * Reset all performance metrics
     */
    public void resetMetrics() {
        modulePerformance.clear();
        totalLockOperations.set(0);
        logger.info("Performance metrics reset completed");
    }
}

// Supporting enums and classes
enum AlertType {
    HIGH_LOCK_CONTENTION, LOW_CACHE_HIT_RATIO, HIGH_RESPONSE_TIME, 
    SLOW_DATABASE_QUERY, HIGH_CONCURRENT_USERS
}

enum AlertSeverity {
    LOW, MEDIUM, HIGH, CRITICAL
}

class PerformanceAlert {
    private AlertType type;
    private String message;
    private LocalDateTime timestamp;
    private AlertSeverity severity;
    
    // Getters and setters...
    public AlertType getType() { return type; }
    public void setType(AlertType type) { this.type = type; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public AlertSeverity getSeverity() { return severity; }
    public void setSeverity(AlertSeverity severity) { this.severity = severity; }
}