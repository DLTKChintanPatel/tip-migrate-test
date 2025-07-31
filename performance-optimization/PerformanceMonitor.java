package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.tiptech.tipqadatamodel.performance.DatabaseQueryOptimizer;
import com.tiptech.tipqadatamodel.performance.LockDataCacheManager;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import javax.management.MBeanServer;
import javax.management.ObjectName;
import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;
import java.lang.management.ThreadMXBean;
import java.lang.management.GarbageCollectorMXBean;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Performance Monitor and Alerting System
 * Provides comprehensive performance monitoring, metrics collection, and alerting
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class PerformanceMonitor {
    
    private static final Logger logger = LogManager.getLogger(PerformanceMonitor.class);
    private static final Logger performanceLogger = LogManager.getLogger("PERFORMANCE");
    
    @Autowired
    private DatabaseQueryOptimizer databaseQueryOptimizer;
    
    @Autowired
    private LockDataCacheManager lockDataCacheManager;
    
    @Autowired
    private WebSocketConnectionManager webSocketConnectionManager;
    
    @Autowired
    private WebSocketLoadBalancer webSocketLoadBalancer;
    
    @Value("${performance.monitor.interval:30}")
    private int monitoringIntervalSeconds;
    
    @Value("${performance.alert.cpu.threshold:80.0}")
    private double cpuThreshold;
    
    @Value("${performance.alert.memory.threshold:85.0}")
    private double memoryThreshold;
    
    @Value("${performance.alert.response.time.threshold:5000}")
    private long responseTimeThreshold;
    
    @Value("${performance.alert.error.rate.threshold:5.0}")
    private double errorRateThreshold;
    
    // Performance metrics
    private final Map<String, PerformanceMetrics> componentMetrics = new ConcurrentHashMap<>();
    private final AtomicLong totalAlerts = new AtomicLong(0);
    private final AtomicLong criticalAlerts = new AtomicLong(0);
    
    // JVM monitoring
    private final MemoryMXBean memoryBean = ManagementFactory.getMemoryMXBean();
    private final ThreadMXBean threadBean = ManagementFactory.getThreadMXBean();
    private final MBeanServer mBeanServer = ManagementFactory.getPlatformMBeanServer();
    
    // Background monitoring
    private ScheduledExecutorService executorService;
    
    @PostConstruct
    public void initialize() {
        executorService = Executors.newScheduledThreadPool(3);
        
        // Schedule system metrics collection
        executorService.scheduleAtFixedRate(
            this::collectSystemMetrics, 
            0, 
            monitoringIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule application metrics collection
        executorService.scheduleAtFixedRate(
            this::collectApplicationMetrics, 
            5, 
            monitoringIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule performance analysis and alerting
        executorService.scheduleAtFixedRate(
            this::analyzePerformanceAndAlert, 
            10, 
            monitoringIntervalSeconds * 2, 
            TimeUnit.SECONDS
        );
        
        logger.info("Performance Monitor initialized with interval: {}s", monitoringIntervalSeconds);
    }
    
    @PreDestroy
    public void cleanup() {
        if (executorService != null) {
            executorService.shutdown();
            try {
                if (!executorService.awaitTermination(10, TimeUnit.SECONDS)) {
                    executorService.shutdownNow();
                }
            } catch (InterruptedException e) {
                executorService.shutdownNow();
                Thread.currentThread().interrupt();
            }
        }
        logger.info("Performance Monitor cleanup completed");
    }
    
    /**
     * Record performance metric for a component
     */
    public void recordMetric(String component, String operation, long duration, boolean success) {
        PerformanceMetrics metrics = componentMetrics.computeIfAbsent(component, k -> new PerformanceMetrics());
        metrics.recordOperation(operation, duration, success);
        
        // Log slow operations
        if (duration > responseTimeThreshold) {
            performanceLogger.warn("Slow operation detected - Component: {}, Operation: {}, Duration: {}ms", 
                                 component, operation, duration);
        }
    }
    
    /**
     * Record custom metric
     */
    public void recordCustomMetric(String metricName, double value) {
        PerformanceMetrics metrics = componentMetrics.computeIfAbsent("custom", k -> new PerformanceMetrics());
        metrics.recordCustomMetric(metricName, value);
    }
    
    /**
     * Get comprehensive performance report
     */
    public PerformanceReport getPerformanceReport() {
        return new PerformanceReport(
            collectSystemMetrics(),
            collectApplicationMetrics(),
            componentMetrics,
            totalAlerts.get(),
            criticalAlerts.get()
        );
    }
    
    /**
     * Collect system-level metrics
     */
    private SystemMetrics collectSystemMetrics() {
        try {
            // Memory metrics
            long usedMemory = memoryBean.getHeapMemoryUsage().getUsed();
            long maxMemory = memoryBean.getHeapMemoryUsage().getMax();
            double memoryUsage = maxMemory > 0 ? (double) usedMemory / maxMemory * 100 : 0;
            
            // Thread metrics
            int threadCount = threadBean.getThreadCount();
            int peakThreadCount = threadBean.getPeakThreadCount();
            
            // CPU metrics (approximation using thread CPU time)
            double cpuUsage = calculateCpuUsage();
            
            // GC metrics
            GCMetrics gcMetrics = collectGCMetrics();
            
            SystemMetrics metrics = new SystemMetrics(
                cpuUsage,
                memoryUsage,
                usedMemory,
                maxMemory,
                threadCount,
                peakThreadCount,
                gcMetrics
            );
            
            // Log metrics periodically
            if (System.currentTimeMillis() % (60 * 1000) < monitoringIntervalSeconds * 1000) {
                performanceLogger.info("System Metrics - CPU: {:.1f}%, Memory: {:.1f}%, Threads: {}, GC: {}ms", 
                                     cpuUsage, memoryUsage, threadCount, gcMetrics.getTotalGcTime());
            }
            
            return metrics;
            
        } catch (Exception e) {
            logger.error("Error collecting system metrics", e);
            return new SystemMetrics(0, 0, 0, 0, 0, 0, new GCMetrics(0, 0));
        }
    }
    
    /**
     * Collect application-specific metrics
     */
    private ApplicationMetrics collectApplicationMetrics() {
        try {
            // Database metrics
            var dbStats = databaseQueryOptimizer.getQueryMetrics();
            var poolStats = databaseQueryOptimizer.getConnectionPoolStats();
            
            // Cache metrics
            var cacheStats = lockDataCacheManager.getCacheStatistics();
            
            // WebSocket metrics
            var wsStats = webSocketConnectionManager.getConnectionStats();
            
            // Load balancer metrics
            var lbStats = webSocketLoadBalancer.getLoadBalancerStats();
            
            ApplicationMetrics metrics = new ApplicationMetrics(
                dbStats,
                poolStats,
                cacheStats,
                wsStats,
                lbStats
            );
            
            // Log application metrics
            performanceLogger.info("App Metrics - DB Queries: {}, Cache Hit Rate: {:.1f}%, WS Connections: {}, LB Servers: {}", 
                                 dbStats.values().stream().mapToLong(m -> m.getTotalExecutions()).sum(),
                                 cacheStats.getHitRate() * 100,
                                 wsStats.getActiveConnections(),
                                 lbStats.getHealthyServers());
            
            return metrics;
            
        } catch (Exception e) {
            logger.error("Error collecting application metrics", e);
            return new ApplicationMetrics(Map.of(), null, null, null, null);
        }
    }
    
    /**
     * Analyze performance and trigger alerts
     */
    private void analyzePerformanceAndAlert() {
        try {
            SystemMetrics systemMetrics = collectSystemMetrics();
            ApplicationMetrics appMetrics = collectApplicationMetrics();
            
            // Check system thresholds
            checkSystemAlerts(systemMetrics);
            
            // Check application thresholds
            checkApplicationAlerts(appMetrics);
            
            // Check component-specific thresholds
            checkComponentAlerts();
            
        } catch (Exception e) {
            logger.error("Error during performance analysis", e);
        }
    }
    
    /**
     * Check system-level alert conditions
     */
    private void checkSystemAlerts(SystemMetrics metrics) {
        // CPU usage alert
        if (metrics.getCpuUsage() > cpuThreshold) {
            triggerAlert(AlertLevel.WARNING, "High CPU Usage", 
                        String.format("CPU usage is %.1f%% (threshold: %.1f%%)", 
                                    metrics.getCpuUsage(), cpuThreshold));
        }
        
        // Memory usage alert
        if (metrics.getMemoryUsage() > memoryThreshold) {
            triggerAlert(AlertLevel.WARNING, "High Memory Usage", 
                        String.format("Memory usage is %.1f%% (threshold: %.1f%%)", 
                                    metrics.getMemoryUsage(), memoryThreshold));
        }
        
        // Critical memory alert
        if (metrics.getMemoryUsage() > 95.0) {
            triggerAlert(AlertLevel.CRITICAL, "Critical Memory Usage", 
                        String.format("Memory usage is critically high: %.1f%%", metrics.getMemoryUsage()));
        }
        
        // Thread count alert
        if (metrics.getThreadCount() > 500) {
            triggerAlert(AlertLevel.WARNING, "High Thread Count", 
                        String.format("Thread count is %d", metrics.getThreadCount()));
        }
    }
    
    /**
     * Check application-level alert conditions
     */
    private void checkApplicationAlerts(ApplicationMetrics metrics) {
        // Database connection pool alert
        if (metrics.getConnectionPoolStats() != null) {
            var poolStats = metrics.getConnectionPoolStats();
            if (poolStats.getUtilizationRate() > 0.9) {
                triggerAlert(AlertLevel.WARNING, "High Database Pool Utilization", 
                            String.format("Connection pool utilization: %.1f%%", 
                                        poolStats.getUtilizationRate() * 100));
            }
        }
        
        // Cache performance alert
        if (metrics.getCacheStats() != null) {
            var cacheStats = metrics.getCacheStats();
            if (cacheStats.getHitRate() < 0.7) {
                triggerAlert(AlertLevel.INFO, "Low Cache Hit Rate", 
                            String.format("Cache hit rate: %.1f%%", cacheStats.getHitRate() * 100));
            }
        }
        
        // WebSocket connection alert
        if (metrics.getWebSocketStats() != null) {
            var wsStats = metrics.getWebSocketStats();
            if (wsStats.getConnectionUtilization() > 0.8) {
                triggerAlert(AlertLevel.WARNING, "High WebSocket Utilization", 
                            String.format("WebSocket utilization: %.1f%%", 
                                        wsStats.getConnectionUtilization() * 100));
            }
        }
        
        // Load balancer health alert
        if (metrics.getLoadBalancerStats() != null) {
            var lbStats = metrics.getLoadBalancerStats();
            if (lbStats.getServerHealthRatio() < 0.5) {
                triggerAlert(AlertLevel.CRITICAL, "Load Balancer Server Health", 
                            String.format("Only %d of %d servers are healthy", 
                                        lbStats.getHealthyServers(), lbStats.getTotalServers()));
            }
        }
    }
    
    /**
     * Check component-specific alert conditions
     */
    private void checkComponentAlerts() {
        for (Map.Entry<String, PerformanceMetrics> entry : componentMetrics.entrySet()) {
            String component = entry.getKey();
            PerformanceMetrics metrics = entry.getValue();
            
            // Error rate alert
            if (metrics.getErrorRate() > errorRateThreshold) {
                triggerAlert(AlertLevel.WARNING, "High Error Rate", 
                            String.format("Component %s error rate: %.1f%%", 
                                        component, metrics.getErrorRate()));
            }
            
            // Average response time alert
            if (metrics.getAverageResponseTime() > responseTimeThreshold) {
                triggerAlert(AlertLevel.WARNING, "High Response Time", 
                            String.format("Component %s average response time: %.0fms", 
                                        component, metrics.getAverageResponseTime()));
            }
        }
    }
    
    /**
     * Trigger an alert
     */
    private void triggerAlert(AlertLevel level, String title, String message) {
        totalAlerts.incrementAndGet();
        
        if (level == AlertLevel.CRITICAL) {
            criticalAlerts.incrementAndGet();
        }
        
        String logMessage = String.format("[%s] %s: %s", level, title, message);
        
        switch (level) {
            case INFO:
                logger.info(logMessage);
                break;
            case WARNING:
                logger.warn(logMessage);
                break;
            case CRITICAL:
                logger.error(logMessage);
                break;
        }
        
        // Additional alerting mechanisms could be added here
        // (email, SMS, webhooks, etc.)
    }
    
    /**
     * Calculate CPU usage approximation
     */
    private double calculateCpuUsage() {
        try {
            ObjectName osName = ObjectName.getInstance("java.lang:type=OperatingSystem");
            Object cpuUsage = mBeanServer.getAttribute(osName, "ProcessCpuLoad");
            if (cpuUsage instanceof Double) {
                return ((Double) cpuUsage) * 100;
            }
        } catch (Exception e) {
            // Fallback calculation or default value
        }
        return 0.0;
    }
    
    /**
     * Collect garbage collection metrics
     */
    private GCMetrics collectGCMetrics() {
        long totalCollections = 0;
        long totalTime = 0;
        
        for (GarbageCollectorMXBean gcBean : ManagementFactory.getGarbageCollectorMXBeans()) {
            totalCollections += gcBean.getCollectionCount();
            totalTime += gcBean.getCollectionTime();
        }
        
        return new GCMetrics(totalCollections, totalTime);
    }
    
    /**
     * Alert levels
     */
    public enum AlertLevel {
        INFO, WARNING, CRITICAL
    }
    
    /**
     * Performance metrics for a component
     */
    public static class PerformanceMetrics {
        private final Map<String, OperationMetrics> operations = new ConcurrentHashMap<>();
        private final Map<String, Double> customMetrics = new ConcurrentHashMap<>();
        
        public void recordOperation(String operation, long duration, boolean success) {
            OperationMetrics metrics = operations.computeIfAbsent(operation, k -> new OperationMetrics());
            metrics.record(duration, success);
        }
        
        public void recordCustomMetric(String name, double value) {
            customMetrics.put(name, value);
        }
        
        public double getAverageResponseTime() {
            return operations.values().stream()
                .mapToDouble(OperationMetrics::getAverageTime)
                .average()
                .orElse(0.0);
        }
        
        public double getErrorRate() {
            return operations.values().stream()
                .mapToDouble(m -> (1.0 - m.getSuccessRate()) * 100)
                .average()
                .orElse(0.0);
        }
        
        public Map<String, OperationMetrics> getOperations() { return operations; }
        public Map<String, Double> getCustomMetrics() { return customMetrics; }
    }
    
    /**
     * Metrics for a specific operation
     */
    public static class OperationMetrics {
        private final AtomicLong totalCalls = new AtomicLong(0);
        private final AtomicLong successfulCalls = new AtomicLong(0);
        private final AtomicLong totalTime = new AtomicLong(0);
        private volatile long minTime = Long.MAX_VALUE;
        private volatile long maxTime = 0;
        
        public void record(long duration, boolean success) {
            totalCalls.incrementAndGet();
            totalTime.addAndGet(duration);
            
            if (success) {
                successfulCalls.incrementAndGet();
            }
            
            if (duration < minTime) minTime = duration;
            if (duration > maxTime) maxTime = duration;
        }
        
        public double getAverageTime() {
            return totalCalls.get() > 0 ? (double) totalTime.get() / totalCalls.get() : 0;
        }
        
        public double getSuccessRate() {
            return totalCalls.get() > 0 ? (double) successfulCalls.get() / totalCalls.get() : 0;
        }
        
        public long getTotalCalls() { return totalCalls.get(); }
        public long getSuccessfulCalls() { return successfulCalls.get(); }
        public long getMinTime() { return minTime == Long.MAX_VALUE ? 0 : minTime; }
        public long getMaxTime() { return maxTime; }
    }
    
    /**
     * System metrics holder
     */
    public static class SystemMetrics {
        private final double cpuUsage;
        private final double memoryUsage;
        private final long usedMemory;
        private final long maxMemory;
        private final int threadCount;
        private final int peakThreadCount;
        private final GCMetrics gcMetrics;
        
        public SystemMetrics(double cpuUsage, double memoryUsage, long usedMemory, long maxMemory,
                           int threadCount, int peakThreadCount, GCMetrics gcMetrics) {
            this.cpuUsage = cpuUsage;
            this.memoryUsage = memoryUsage;
            this.usedMemory = usedMemory;
            this.maxMemory = maxMemory;
            this.threadCount = threadCount;
            this.peakThreadCount = peakThreadCount;
            this.gcMetrics = gcMetrics;
        }
        
        public double getCpuUsage() { return cpuUsage; }
        public double getMemoryUsage() { return memoryUsage; }
        public long getUsedMemory() { return usedMemory; }
        public long getMaxMemory() { return maxMemory; }
        public int getThreadCount() { return threadCount; }
        public int getPeakThreadCount() { return peakThreadCount; }
        public GCMetrics getGcMetrics() { return gcMetrics; }
    }
    
    /**
     * Application metrics holder
     */
    public static class ApplicationMetrics {
        private final Map<String, DatabaseQueryOptimizer.QueryMetrics> queryMetrics;
        private final DatabaseQueryOptimizer.ConnectionPoolStats connectionPoolStats;
        private final LockDataCacheManager.CacheStatistics cacheStats;
        private final WebSocketConnectionManager.WebSocketConnectionStats webSocketStats;
        private final WebSocketLoadBalancer.LoadBalancerStats loadBalancerStats;
        
        public ApplicationMetrics(Map<String, DatabaseQueryOptimizer.QueryMetrics> queryMetrics,
                                DatabaseQueryOptimizer.ConnectionPoolStats connectionPoolStats,
                                LockDataCacheManager.CacheStatistics cacheStats,
                                WebSocketConnectionManager.WebSocketConnectionStats webSocketStats,
                                WebSocketLoadBalancer.LoadBalancerStats loadBalancerStats) {
            this.queryMetrics = queryMetrics;
            this.connectionPoolStats = connectionPoolStats;
            this.cacheStats = cacheStats;
            this.webSocketStats = webSocketStats;
            this.loadBalancerStats = loadBalancerStats;
        }
        
        public Map<String, DatabaseQueryOptimizer.QueryMetrics> getQueryMetrics() { return queryMetrics; }
        public DatabaseQueryOptimizer.ConnectionPoolStats getConnectionPoolStats() { return connectionPoolStats; }
        public LockDataCacheManager.CacheStatistics getCacheStats() { return cacheStats; }
        public WebSocketConnectionManager.WebSocketConnectionStats getWebSocketStats() { return webSocketStats; }
        public WebSocketLoadBalancer.LoadBalancerStats getLoadBalancerStats() { return loadBalancerStats; }
    }
    
    /**
     * GC metrics holder
     */
    public static class GCMetrics {
        private final long totalCollections;
        private final long totalGcTime;
        
        public GCMetrics(long totalCollections, long totalGcTime) {
            this.totalCollections = totalCollections;
            this.totalGcTime = totalGcTime;
        }
        
        public long getTotalCollections() { return totalCollections; }
        public long getTotalGcTime() { return totalGcTime; }
    }
    
    /**
     * Comprehensive performance report
     */
    public static class PerformanceReport {
        private final SystemMetrics systemMetrics;
        private final ApplicationMetrics applicationMetrics;
        private final Map<String, PerformanceMetrics> componentMetrics;
        private final long totalAlerts;
        private final long criticalAlerts;
        
        public PerformanceReport(SystemMetrics systemMetrics, ApplicationMetrics applicationMetrics,
                               Map<String, PerformanceMetrics> componentMetrics,
                               long totalAlerts, long criticalAlerts) {
            this.systemMetrics = systemMetrics;
            this.applicationMetrics = applicationMetrics;
            this.componentMetrics = componentMetrics;
            this.totalAlerts = totalAlerts;
            this.criticalAlerts = criticalAlerts;
        }
        
        public SystemMetrics getSystemMetrics() { return systemMetrics; }
        public ApplicationMetrics getApplicationMetrics() { return applicationMetrics; }
        public Map<String, PerformanceMetrics> getComponentMetrics() { return componentMetrics; }
        public long getTotalAlerts() { return totalAlerts; }
        public long getCriticalAlerts() { return criticalAlerts; }
    }
}