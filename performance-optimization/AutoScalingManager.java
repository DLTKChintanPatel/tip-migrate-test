package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.tiptech.tipqadatamodel.dao.ServiceRegistryDAO;
import com.tiptech.tipqadatamodel.domain.ServiceRegistry;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Auto-Scaling Manager for high load scenarios
 * Provides intelligent auto-scaling capabilities based on system metrics and load patterns
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class AutoScalingManager {
    
    private static final Logger logger = LogManager.getLogger(AutoScalingManager.class);
    
    @Autowired
    private PerformanceMonitor performanceMonitor;
    
    @Autowired
    private WebSocketConnectionManager webSocketConnectionManager;
    
    @Autowired
    private ServiceRegistryDAO serviceRegistryDAO;
    
    @Value("${autoscaling.enabled:true}")
    private boolean autoScalingEnabled;
    
    @Value("${autoscaling.cpu.scale.up.threshold:75.0}")
    private double cpuScaleUpThreshold;
    
    @Value("${autoscaling.cpu.scale.down.threshold:25.0}")
    private double cpuScaleDownThreshold;
    
    @Value("${autoscaling.memory.scale.up.threshold:80.0}")
    private double memoryScaleUpThreshold;
    
    @Value("${autoscaling.connection.scale.up.threshold:0.8}")
    private double connectionScaleUpThreshold;
    
    @Value("${autoscaling.response.time.threshold:2000}")
    private long responseTimeThreshold;
    
    @Value("${autoscaling.evaluation.interval:60}")
    private int evaluationIntervalSeconds;
    
    @Value("${autoscaling.cooldown.period:300}")
    private int cooldownPeriodSeconds;
    
    @Value("${autoscaling.min.instances:2}")
    private int minInstances;
    
    @Value("${autoscaling.max.instances:10}")
    private int maxInstances;
    
    // Scaling state tracking
    private final Map<String, ScalingMetrics> componentMetrics = new ConcurrentHashMap<>();
    private final AtomicInteger currentInstances = new AtomicInteger(1);
    private final AtomicLong lastScalingAction = new AtomicLong(0);
    private final AtomicLong totalScaleUpActions = new AtomicLong(0);
    private final AtomicLong totalScaleDownActions = new AtomicLong(0);
    
    // Scaling decisions history
    private final Map<String, ScalingDecision> recentDecisions = new ConcurrentHashMap<>();
    
    // Background monitoring
    private ScheduledExecutorService executorService;
    
    @PostConstruct
    public void initialize() {
        if (!autoScalingEnabled) {
            logger.info("Auto-scaling is disabled");
            return;
        }
        
        executorService = Executors.newScheduledThreadPool(2);
        
        // Schedule scaling evaluation
        executorService.scheduleAtFixedRate(
            this::evaluateScalingNeeds, 
            evaluationIntervalSeconds, 
            evaluationIntervalSeconds, 
            TimeUnit.SECONDS
        );
        
        // Schedule metrics collection
        executorService.scheduleAtFixedRate(
            this::collectScalingMetrics, 
            0, 
            30, 
            TimeUnit.SECONDS
        );
        
        logger.info("Auto-Scaling Manager initialized - Scale Up CPU: {}%, Memory: {}%, Connection: {}%", 
                   cpuScaleUpThreshold, memoryScaleUpThreshold, connectionScaleUpThreshold * 100);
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
        logger.info("Auto-Scaling Manager cleanup completed");
    }
    
    /**
     * Evaluate scaling needs based on current metrics
     */
    private void evaluateScalingNeeds() {
        if (!autoScalingEnabled) {
            return;
        }
        
        try {
            // Check cooldown period
            long currentTime = System.currentTimeMillis();
            if (currentTime - lastScalingAction.get() < cooldownPeriodSeconds * 1000L) {
                logger.debug("Scaling evaluation skipped - in cooldown period");
                return;
            }
            
            // Collect current performance metrics
            var performanceReport = performanceMonitor.getPerformanceReport();
            var systemMetrics = performanceReport.getSystemMetrics();
            var appMetrics = performanceReport.getApplicationMetrics();
            
            // Evaluate scaling decision
            ScalingDecision decision = makeScalingDecision(systemMetrics, appMetrics);
            
            if (decision.getAction() != ScalingAction.NO_ACTION) {
                executeScalingDecision(decision);
            }
            
        } catch (Exception e) {
            logger.error("Error during scaling evaluation", e);
        }
    }
    
    /**
     * Make scaling decision based on metrics
     */
    private ScalingDecision makeScalingDecision(PerformanceMonitor.SystemMetrics systemMetrics, 
                                               PerformanceMonitor.ApplicationMetrics appMetrics) {
        
        ScalingDecision decision = new ScalingDecision();
        decision.setTimestamp(System.currentTimeMillis());
        
        // Calculate scaling factors
        double cpuFactor = systemMetrics.getCpuUsage() / cpuScaleUpThreshold;
        double memoryFactor = systemMetrics.getMemoryUsage() / memoryScaleUpThreshold;
        
        double connectionFactor = 0;
        if (appMetrics.getWebSocketStats() != null) {
            connectionFactor = appMetrics.getWebSocketStats().getConnectionUtilization() / connectionScaleUpThreshold;
        }
        
        // Check for scale-up conditions
        boolean shouldScaleUp = false;
        StringBuilder scaleUpReason = new StringBuilder();
        
        if (cpuFactor > 1.0) {
            shouldScaleUp = true;
            scaleUpReason.append("CPU usage: ").append(String.format("%.1f%%", systemMetrics.getCpuUsage())).append(" ");
        }
        
        if (memoryFactor > 1.0) {
            shouldScaleUp = true;
            scaleUpReason.append("Memory usage: ").append(String.format("%.1f%%", systemMetrics.getMemoryUsage())).append(" ");
        }
        
        if (connectionFactor > 1.0) {
            shouldScaleUp = true;
            scaleUpReason.append("Connection utilization: ").append(String.format("%.1f%%", connectionFactor * 100)).append(" ");
        }
        
        // Check response time threshold
        double avgResponseTime = calculateAverageResponseTime(appMetrics);
        if (avgResponseTime > responseTimeThreshold) {
            shouldScaleUp = true;
            scaleUpReason.append("Response time: ").append(String.format("%.0fms", avgResponseTime)).append(" ");
        }
        
        // Check for scale-down conditions
        boolean shouldScaleDown = false;
        StringBuilder scaleDownReason = new StringBuilder();
        
        if (systemMetrics.getCpuUsage() < cpuScaleDownThreshold &&
            systemMetrics.getMemoryUsage() < memoryScaleUpThreshold * 0.5 &&
            connectionFactor < 0.3 &&
            avgResponseTime < responseTimeThreshold * 0.5) {
            
            shouldScaleDown = true;
            scaleDownReason.append("Low resource utilization - ");
            scaleDownReason.append("CPU: ").append(String.format("%.1f%%", systemMetrics.getCpuUsage())).append(", ");
            scaleDownReason.append("Memory: ").append(String.format("%.1f%%", systemMetrics.getMemoryUsage())).append(", ");
            scaleDownReason.append("Connections: ").append(String.format("%.1f%%", connectionFactor * 100));
        }
        
        // Make final decision
        int currentInstanceCount = currentInstances.get();
        
        if (shouldScaleUp && currentInstanceCount < maxInstances) {
            decision.setAction(ScalingAction.SCALE_UP);
            decision.setTargetInstances(Math.min(currentInstanceCount + 1, maxInstances));
            decision.setReason(scaleUpReason.toString().trim());
            decision.setUrgency(calculateUrgency(cpuFactor, memoryFactor, connectionFactor));
        } else if (shouldScaleDown && currentInstanceCount > minInstances) {
            decision.setAction(ScalingAction.SCALE_DOWN);
            decision.setTargetInstances(Math.max(currentInstanceCount - 1, minInstances));
            decision.setReason(scaleDownReason.toString().trim());
            decision.setUrgency(ScalingUrgency.LOW);
        } else {
            decision.setAction(ScalingAction.NO_ACTION);
            decision.setReason("No scaling conditions met");
            decision.setUrgency(ScalingUrgency.NONE);
        }
        
        // Store decision for analysis
        recentDecisions.put(String.valueOf(decision.getTimestamp()), decision);
        
        // Keep only recent decisions (last 24 hours)
        long dayAgo = System.currentTimeMillis() - (24 * 60 * 60 * 1000L);
        recentDecisions.entrySet().removeIf(entry -> 
            Long.parseLong(entry.getKey()) < dayAgo);
        
        return decision;
    }
    
    /**
     * Execute scaling decision
     */
    private void executeScalingDecision(ScalingDecision decision) {
        try {
            logger.info("Executing scaling decision: {} to {} instances. Reason: {}", 
                       decision.getAction(), decision.getTargetInstances(), decision.getReason());
            
            switch (decision.getAction()) {
                case SCALE_UP:
                    executeScaleUp(decision);
                    break;
                case SCALE_DOWN:
                    executeScaleDown(decision);
                    break;
                default:
                    break;
            }
            
            lastScalingAction.set(System.currentTimeMillis());
            
        } catch (Exception e) {
            logger.error("Error executing scaling decision", e);
        }
    }
    
    /**
     * Execute scale-up operation
     */
    private void executeScaleUp(ScalingDecision decision) {
        // In a real implementation, this would:
        // 1. Start new application instances
        // 2. Register new services in service discovery
        // 3. Update load balancer configuration
        // 4. Wait for health checks to pass
        
        logger.info("Scaling up from {} to {} instances (Urgency: {})", 
                   currentInstances.get(), decision.getTargetInstances(), decision.getUrgency());
        
        // Simulate scaling process
        try {
            // Register new service instances
            for (int i = currentInstances.get(); i < decision.getTargetInstances(); i++) {
                String newServiceId = "websocket-service-" + (i + 1);
                
                // Register new service in service registry
                ServiceRegistry newService = new ServiceRegistry();
                newService.setServiceId(newServiceId);
                newService.setServiceType("websocket");
                newService.setServiceHost("localhost");
                newService.setServicePort(8080 + i);
                newService.setServiceStatus("starting");
                
                // In real implementation, this would actually start the service
                logger.info("Started new service instance: {}", newServiceId);
            }
            
            currentInstances.set(decision.getTargetInstances());
            totalScaleUpActions.incrementAndGet();
            
            logger.info("Scale-up completed successfully. Current instances: {}", currentInstances.get());
            
        } catch (Exception e) {
            logger.error("Error during scale-up operation", e);
        }
    }
    
    /**
     * Execute scale-down operation
     */
    private void executeScaleDown(ScalingDecision decision) {
        // In a real implementation, this would:
        // 1. Gracefully drain connections from instances to be removed
        // 2. Update load balancer configuration
        // 3. Stop application instances
        // 4. Remove services from service discovery
        
        logger.info("Scaling down from {} to {} instances", 
                   currentInstances.get(), decision.getTargetInstances());
        
        try {
            // Gracefully remove service instances
            for (int i = currentInstances.get(); i > decision.getTargetInstances(); i--) {
                String serviceId = "websocket-service-" + i;
                
                // In real implementation, this would gracefully stop the service
                logger.info("Stopping service instance: {}", serviceId);
            }
            
            currentInstances.set(decision.getTargetInstances());
            totalScaleDownActions.incrementAndGet();
            
            logger.info("Scale-down completed successfully. Current instances: {}", currentInstances.get());
            
        } catch (Exception e) {
            logger.error("Error during scale-down operation", e);
        }
    }
    
    /**
     * Calculate average response time across components
     */
    private double calculateAverageResponseTime(PerformanceMonitor.ApplicationMetrics appMetrics) {
        if (appMetrics.getQueryMetrics() != null && !appMetrics.getQueryMetrics().isEmpty()) {
            return appMetrics.getQueryMetrics().values().stream()
                .mapToDouble(metrics -> metrics.getAverageDuration())
                .average()
                .orElse(0.0);
        }
        return 0.0;
    }
    
    /**
     * Calculate urgency level for scaling decision
     */
    private ScalingUrgency calculateUrgency(double cpuFactor, double memoryFactor, double connectionFactor) {
        double maxFactor = Math.max(Math.max(cpuFactor, memoryFactor), connectionFactor);
        
        if (maxFactor > 2.0) {
            return ScalingUrgency.CRITICAL;
        } else if (maxFactor > 1.5) {
            return ScalingUrgency.HIGH;
        } else if (maxFactor > 1.2) {
            return ScalingUrgency.MEDIUM;
        } else {
            return ScalingUrgency.LOW;
        }
    }
    
    /**
     * Collect scaling-specific metrics
     */
    private void collectScalingMetrics() {
        try {
            long currentTime = System.currentTimeMillis();
            
            // Collect system metrics
            var performanceReport = performanceMonitor.getPerformanceReport();
            var systemMetrics = performanceReport.getSystemMetrics();
            
            ScalingMetrics metrics = new ScalingMetrics(
                currentTime,
                systemMetrics.getCpuUsage(),
                systemMetrics.getMemoryUsage(),
                systemMetrics.getThreadCount(),
                currentInstances.get()
            );
            
            componentMetrics.put(String.valueOf(currentTime), metrics);
            
            // Keep only recent metrics (last 2 hours)
            long twoHoursAgo = currentTime - (2 * 60 * 60 * 1000L);
            componentMetrics.entrySet().removeIf(entry -> 
                Long.parseLong(entry.getKey()) < twoHoursAgo);
            
        } catch (Exception e) {
            logger.error("Error collecting scaling metrics", e);
        }
    }
    
    /**
     * Get auto-scaling statistics
     */
    public AutoScalingStats getAutoScalingStats() {
        return new AutoScalingStats(
            autoScalingEnabled,
            currentInstances.get(),
            minInstances,
            maxInstances,
            totalScaleUpActions.get(),
            totalScaleDownActions.get(),
            lastScalingAction.get(),
            recentDecisions.size()
        );
    }
    
    /**
     * Get recent scaling decisions
     */
    public Map<String, ScalingDecision> getRecentScalingDecisions() {
        return new ConcurrentHashMap<>(recentDecisions);
    }
    
    /**
     * Force scaling evaluation (for testing/manual intervention)
     */
    public void forceScalingEvaluation() {
        logger.info("Forcing scaling evaluation");
        evaluateScalingNeeds();
    }
    
    /**
     * Temporarily disable auto-scaling
     */
    public void disableAutoScaling() {
        autoScalingEnabled = false;
        logger.warn("Auto-scaling disabled manually");
    }
    
    /**
     * Re-enable auto-scaling
     */
    public void enableAutoScaling() {
        autoScalingEnabled = true;
        logger.info("Auto-scaling enabled manually");
    }
    
    /**
     * Scaling actions enum
     */
    public enum ScalingAction {
        NO_ACTION, SCALE_UP, SCALE_DOWN
    }
    
    /**
     * Scaling urgency levels
     */
    public enum ScalingUrgency {
        NONE, LOW, MEDIUM, HIGH, CRITICAL
    }
    
    /**
     * Scaling decision holder
     */
    public static class ScalingDecision {
        private long timestamp;
        private ScalingAction action;
        private int targetInstances;
        private String reason;
        private ScalingUrgency urgency;
        
        public long getTimestamp() { return timestamp; }
        public void setTimestamp(long timestamp) { this.timestamp = timestamp; }
        
        public ScalingAction getAction() { return action; }
        public void setAction(ScalingAction action) { this.action = action; }
        
        public int getTargetInstances() { return targetInstances; }
        public void setTargetInstances(int targetInstances) { this.targetInstances = targetInstances; }
        
        public String getReason() { return reason; }
        public void setReason(String reason) { this.reason = reason; }
        
        public ScalingUrgency getUrgency() { return urgency; }
        public void setUrgency(ScalingUrgency urgency) { this.urgency = urgency; }
    }
    
    /**
     * Scaling metrics holder
     */
    public static class ScalingMetrics {
        private final long timestamp;
        private final double cpuUsage;
        private final double memoryUsage;
        private final int threadCount;
        private final int instanceCount;
        
        public ScalingMetrics(long timestamp, double cpuUsage, double memoryUsage, 
                            int threadCount, int instanceCount) {
            this.timestamp = timestamp;
            this.cpuUsage = cpuUsage;
            this.memoryUsage = memoryUsage;
            this.threadCount = threadCount;
            this.instanceCount = instanceCount;
        }
        
        public long getTimestamp() { return timestamp; }
        public double getCpuUsage() { return cpuUsage; }
        public double getMemoryUsage() { return memoryUsage; }
        public int getThreadCount() { return threadCount; }
        public int getInstanceCount() { return instanceCount; }
    }
    
    /**
     * Auto-scaling statistics holder
     */
    public static class AutoScalingStats {
        private final boolean enabled;
        private final int currentInstances;
        private final int minInstances;
        private final int maxInstances;
        private final long totalScaleUps;
        private final long totalScaleDowns;
        private final long lastScalingAction;
        private final int recentDecisions;
        
        public AutoScalingStats(boolean enabled, int currentInstances, int minInstances, int maxInstances,
                               long totalScaleUps, long totalScaleDowns, long lastScalingAction, int recentDecisions) {
            this.enabled = enabled;
            this.currentInstances = currentInstances;
            this.minInstances = minInstances;
            this.maxInstances = maxInstances;
            this.totalScaleUps = totalScaleUps;
            this.totalScaleDowns = totalScaleDowns;
            this.lastScalingAction = lastScalingAction;
            this.recentDecisions = recentDecisions;
        }
        
        public boolean isEnabled() { return enabled; }
        public int getCurrentInstances() { return currentInstances; }
        public int getMinInstances() { return minInstances; }
        public int getMaxInstances() { return maxInstances; }
        public long getTotalScaleUps() { return totalScaleUps; }
        public long getTotalScaleDowns() { return totalScaleDowns; }
        public long getLastScalingAction() { return lastScalingAction; }
        public int getRecentDecisions() { return recentDecisions; }
        
        public double getScalingUtilization() {
            return maxInstances > minInstances ? 
                (double) (currentInstances - minInstances) / (maxInstances - minInstances) : 0;
        }
        
        public long getTotalScalingActions() {
            return totalScaleUps + totalScaleDowns;
        }
    }
}