// LINT_TAG F2E8A5D1B7C4F9E3A6D2B8C5F1E7A4D9B3C6F2E8A1D5B9C3F7E4A2D6B1C8F5E9
//Agent 9: Database Performance Optimization Agent - 2025-07-31
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.util.DatabasePerformanceMonitor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class DatabasePerformanceService {

    private static final Logger logger = LogManager.getLogger(DatabasePerformanceService.class);
    
    @Autowired
    private DatabasePerformanceMonitor performanceMonitor;
    
    private final Map<String, Object> lastMetrics = new ConcurrentHashMap<>();
    private volatile boolean alertsEnabled = true;
    
    @Scheduled(fixedRate = 60000) // Every minute
    public void monitorConnectionPool() {
        try {
            Map<String, Object> metrics = performanceMonitor.getConnectionPoolMetrics();
            
            // Store metrics for trend analysis
            lastMetrics.putAll(metrics);
            
            // Check for alert conditions
            if (alertsEnabled) {
                checkConnectionPoolAlerts(metrics);
            }
            
        } catch (Exception e) {
            logger.error("Error during connection pool monitoring: " + e.getMessage(), e);
        }
    }
    
    @Scheduled(fixedRate = 300000) // Every 5 minutes
    public void monitorLockTablePerformance() {
        try {
            Map<String, Object> metrics = performanceMonitor.getLockTablePerformanceMetrics();
            
            // Store metrics for trend analysis
            lastMetrics.putAll(metrics);
            
            // Check for alert conditions
            if (alertsEnabled) {
                checkLockTableAlerts(metrics);
            }
            
            // Log performance summary
            if (logger.isInfoEnabled()) {
                performanceMonitor.logPerformanceMetrics();
            }
            
        } catch (Exception e) {
            logger.error("Error during lock table performance monitoring: " + e.getMessage(), e);
        }
    }
    
    @Scheduled(fixedRate = 1800000) // Every 30 minutes
    public void monitorIndexUsage() {
        try {
            Map<String, Object> metrics = performanceMonitor.getIndexUsageMetrics();
            
            // Store metrics for analysis
            lastMetrics.putAll(metrics);
            
            // Log index usage summary
            logIndexUsageSummary(metrics);
            
        } catch (Exception e) {
            logger.error("Error during index usage monitoring: " + e.getMessage(), e);
        }
    }
    
    private void checkConnectionPoolAlerts(Map<String, Object> metrics) {
        // High utilization alert (>80%)
        if (Boolean.TRUE.equals(metrics.get("high_utilization_alert"))) {
            logger.warn("CONNECTION POOL ALERT: High utilization detected - Pool: {}%, Active: {}, Total: {}",
                       metrics.get("pool_utilization_percent"),
                       metrics.get("active_connections"),
                       metrics.get("total_connections"));
        }
        
        // Threads waiting alert
        if (Boolean.TRUE.equals(metrics.get("threads_waiting_alert"))) {
            Integer waitingThreads = (Integer) metrics.get("threads_awaiting_connection");
            logger.error("CONNECTION POOL CRITICAL: {} threads waiting for connections - Pool may be exhausted",
                        waitingThreads);
        }
        
        // Very high utilization (>95%)
        Object utilizationObj = metrics.get("pool_utilization_percent");
        if (utilizationObj instanceof Number) {
            double utilization = ((Number) utilizationObj).doubleValue();
            if (utilization > 95.0) {
                logger.error("CONNECTION POOL CRITICAL: Utilization at {}% - Immediate action required", utilization);
            }
        }
    }
    
    private void checkLockTableAlerts(Map<String, Object> metrics) {
        // Check for excessive active locks
        Object activeLocksObj = metrics.get("active_locks");
        Object totalLocksObj = metrics.get("total_locks");
        
        if (activeLocksObj instanceof Number && totalLocksObj instanceof Number) {
            int activeLocks = ((Number) activeLocksObj).intValue();
            int totalLocks = ((Number) totalLocksObj).intValue();
            
            // Alert if more than 1000 active locks
            if (activeLocks > 1000) {
                logger.warn("LOCK TABLE ALERT: High number of active locks - Active: {}, Total: {}", 
                           activeLocks, totalLocks);
            }
            
            // Alert if lock efficiency is low (<50%)
            Object efficiencyObj = metrics.get("lock_efficiency_percent");
            if (efficiencyObj instanceof Number) {
                double efficiency = ((Number) efficiencyObj).doubleValue();
                if (efficiency < 50.0) {
                    logger.warn("LOCK TABLE ALERT: Low lock efficiency at {}% - Consider cleanup", efficiency);
                }
            }
        }
        
        // Check average lock duration
        Object avgDurationObj = metrics.get("avg_lock_duration_minutes");
        if (avgDurationObj instanceof Number) {
            double avgDuration = ((Number) avgDurationObj).doubleValue();
            if (avgDuration > 60.0) { // More than 1 hour average
                logger.warn("LOCK TABLE ALERT: High average lock duration - {} minutes", avgDuration);
            }
        }
    }
    
    private void logIndexUsageSummary(Map<String, Object> metrics) {
        logger.info("=== Index Usage Summary ===");
        
        // Log Oracle indexes if available
        Object oracleIndexCount = metrics.get("oracle_performance_indexes_count");
        if (oracleIndexCount instanceof Number) {
            logger.info("Oracle performance indexes active: {}", oracleIndexCount);
        }
        
        // Log SQL Server indexes if available
        Object sqlServerIndexCount = metrics.get("sqlserver_performance_indexes_count");
        if (sqlServerIndexCount instanceof Number) {
            logger.info("SQL Server performance indexes active: {}", sqlServerIndexCount);
        }
        
        // Log specific index statistics
        metrics.entrySet().stream()
               .filter(entry -> entry.getKey().contains("_seeks") || entry.getKey().contains("_scans"))
               .forEach(entry -> logger.debug("Index metric: {} = {}", entry.getKey(), entry.getValue()));
    }
    
    public Map<String, Object> getCurrentMetrics() {
        return new ConcurrentHashMap<>(lastMetrics);
    }
    
    public Map<String, Object> getConnectionPoolStatus() {
        try {
            return performanceMonitor.getConnectionPoolMetrics();
        } catch (Exception e) {
            logger.error("Error retrieving connection pool status: " + e.getMessage());
            Map<String, Object> errorMetrics = new ConcurrentHashMap<>();
            errorMetrics.put("status", "error");
            errorMetrics.put("error_message", e.getMessage());
            return errorMetrics;
        }
    }
    
    public Map<String, Object> getLockTableStatus() {
        try {
            return performanceMonitor.getLockTablePerformanceMetrics();
        } catch (Exception e) {
            logger.error("Error retrieving lock table status: " + e.getMessage());
            Map<String, Object> errorMetrics = new ConcurrentHashMap<>();
            errorMetrics.put("status", "error");
            errorMetrics.put("error_message", e.getMessage());
            return errorMetrics;
        }
    }
    
    public boolean isSystemPerformanceOptimal() {
        try {
            return performanceMonitor.isPerformanceOptimal();
        } catch (Exception e) {
            logger.error("Error checking system performance: " + e.getMessage());
            return false;
        }
    }
    
    public void enableAlerts() {
        alertsEnabled = true;
        logger.info("Database performance alerts enabled");
    }
    
    public void disableAlerts() {
        alertsEnabled = false;
        logger.info("Database performance alerts disabled");
    }
    
    public boolean areAlertsEnabled() {
        return alertsEnabled;
    }
    
    public void forceMetricsUpdate() {
        logger.info("Forcing database performance metrics update...");
        monitorConnectionPool();
        monitorLockTablePerformance();
        monitorIndexUsage();
        logger.info("Database performance metrics update completed");
    }
    
    public String getPerformanceSummary() {
        StringBuilder summary = new StringBuilder();
        
        try {
            Map<String, Object> poolMetrics = getConnectionPoolStatus();
            Map<String, Object> lockMetrics = getLockTableStatus();
            
            summary.append("=== Database Performance Summary ===\n");
            summary.append(String.format("Connection Pool: %s/%s active (%.1f%% utilization)\n",
                                        poolMetrics.get("active_connections"),
                                        poolMetrics.get("total_connections"),
                                        poolMetrics.get("pool_utilization_percent")));
            
            summary.append(String.format("Lock Table: %s active locks, %s active sessions\n",
                                        lockMetrics.get("active_locks"),
                                        lockMetrics.get("active_sessions")));
            
            summary.append(String.format("System Status: %s\n",
                                        isSystemPerformanceOptimal() ? "OPTIMAL" : "NEEDS ATTENTION"));
            
        } catch (Exception e) {
            summary.append("Error generating performance summary: ").append(e.getMessage());
        }
        
        return summary.toString();
    }
}