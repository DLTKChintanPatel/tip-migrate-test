/**
 * Bottleneck Identification and Resolution Strategy Service
 * Analyzes system performance to identify bottlenecks and provides resolution strategies
 */
package com.tiptech.tipqaweb.performance.bottleneck;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.concurrent.ConcurrentHashMap;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.stream.Collectors;
import java.time.LocalDateTime;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class BottleneckAnalyzer {
    
    private static final Logger logger = LoggerFactory.getLogger(BottleneckAnalyzer.class);
    
    // Performance data collection
    private final Map<String, PerformanceMetrics> componentMetrics = new ConcurrentHashMap<>();
    private final Map<String, BottleneckIncident> detectedBottlenecks = new ConcurrentHashMap<>();
    
    // Analysis thresholds
    private static final double HIGH_CPU_THRESHOLD = 80.0;
    private static final double HIGH_MEMORY_THRESHOLD = 85.0;
    private static final long HIGH_RESPONSE_TIME_THRESHOLD = 2000; // 2 seconds
    private static final double HIGH_ERROR_RATE_THRESHOLD = 0.05; // 5%
    private static final int HIGH_QUEUE_SIZE_THRESHOLD = 100;
    
    /**
     * Analyze system components for performance bottlenecks
     */
    @Scheduled(fixedDelay = 60000) // Every minute
    public void analyzeBottlenecks() {
        try {
            logger.debug("Starting bottleneck analysis");
            
            List<BottleneckIncident> newBottlenecks = new ArrayList<>();
            
            // Analyze each component
            for (Map.Entry<String, PerformanceMetrics> entry : componentMetrics.entrySet()) {
                String component = entry.getKey();
                PerformanceMetrics metrics = entry.getValue();
                
                List<BottleneckType> bottlenecks = identifyBottlenecks(component, metrics);
                
                for (BottleneckType type : bottlenecks) {
                    String incidentKey = component + "_" + type.name();
                    
                    if (!detectedBottlenecks.containsKey(incidentKey)) {
                        BottleneckIncident incident = new BottleneckIncident();
                        incident.setComponent(component);
                        incident.setType(type);
                        incident.setDetectedAt(LocalDateTime.now());
                        incident.setSeverity(determineSeverity(type, metrics));
                        incident.setMetrics(metrics.clone());
                        incident.setResolutionStrategy(generateResolutionStrategy(type, component, metrics));
                        
                        detectedBottlenecks.put(incidentKey, incident);
                        newBottlenecks.add(incident);
                        
                        logger.warn("BOTTLENECK DETECTED: {} in component {} with severity {}", 
                            type, component, incident.getSeverity());
                    }
                }
            }
            
            // Generate comprehensive analysis report
            if (!newBottlenecks.isEmpty()) {
                generateBottleneckReport(newBottlenecks);
            }
            
            // Clean up resolved bottlenecks
            cleanupResolvedBottlenecks();
            
        } catch (Exception e) {
            logger.error("Error during bottleneck analysis", e);
        }
    }
    
    /**
     * Identify bottlenecks in a specific component
     */
    private List<BottleneckType> identifyBottlenecks(String component, PerformanceMetrics metrics) {
        List<BottleneckType> bottlenecks = new ArrayList<>();
        
        // CPU bottleneck
        if (metrics.getCpuUsage() > HIGH_CPU_THRESHOLD) {
            bottlenecks.add(BottleneckType.HIGH_CPU_USAGE);
        }
        
        // Memory bottleneck
        if (metrics.getMemoryUsage() > HIGH_MEMORY_THRESHOLD) {
            bottlenecks.add(BottleneckType.HIGH_MEMORY_USAGE);
        }
        
        // Response time bottleneck
        if (metrics.getAverageResponseTime() > HIGH_RESPONSE_TIME_THRESHOLD) {
            bottlenecks.add(BottleneckType.HIGH_RESPONSE_TIME);
        }
        
        // Error rate bottleneck
        if (metrics.getErrorRate() > HIGH_ERROR_RATE_THRESHOLD) {
            bottlenecks.add(BottleneckType.HIGH_ERROR_RATE);
        }
        
        // Queue size bottleneck
        if (metrics.getQueueSize() > HIGH_QUEUE_SIZE_THRESHOLD) {
            bottlenecks.add(BottleneckType.QUEUE_BACKLOG);
        }
        
        // Database connection bottleneck
        if (metrics.getDatabaseConnectionUsage() > 0.9) {
            bottlenecks.add(BottleneckType.DATABASE_CONNECTION_POOL);
        }
        
        // Lock contention bottleneck
        if (metrics.getLockContentionRatio() > 0.3) {
            bottlenecks.add(BottleneckType.LOCK_CONTENTION);
        }
        
        // Cache efficiency bottleneck
        if (metrics.getCacheHitRatio() < 0.7) {
            bottlenecks.add(BottleneckType.LOW_CACHE_EFFICIENCY);
        }
        
        // Network bottleneck
        if (metrics.getNetworkLatency() > 500) { // 500ms
            bottlenecks.add(BottleneckType.NETWORK_LATENCY);
        }
        
        return bottlenecks;
    }
    
    /**
     * Determine severity of bottleneck
     */
    private BottleneckSeverity determineSeverity(BottleneckType type, PerformanceMetrics metrics) {
        switch (type) {
            case HIGH_CPU_USAGE:
                return metrics.getCpuUsage() > 95 ? BottleneckSeverity.CRITICAL : 
                       metrics.getCpuUsage() > 90 ? BottleneckSeverity.HIGH : BottleneckSeverity.MEDIUM;
                       
            case HIGH_MEMORY_USAGE:
                return metrics.getMemoryUsage() > 95 ? BottleneckSeverity.CRITICAL : 
                       metrics.getMemoryUsage() > 90 ? BottleneckSeverity.HIGH : BottleneckSeverity.MEDIUM;
                       
            case HIGH_RESPONSE_TIME:
                return metrics.getAverageResponseTime() > 5000 ? BottleneckSeverity.CRITICAL :
                       metrics.getAverageResponseTime() > 3000 ? BottleneckSeverity.HIGH : BottleneckSeverity.MEDIUM;
                       
            case HIGH_ERROR_RATE:
                return metrics.getErrorRate() > 0.1 ? BottleneckSeverity.CRITICAL : BottleneckSeverity.HIGH;
                
            case LOCK_CONTENTION:
                return metrics.getLockContentionRatio() > 0.5 ? BottleneckSeverity.HIGH : BottleneckSeverity.MEDIUM;
                
            default:
                return BottleneckSeverity.MEDIUM;
        }
    }
    
    /**
     * Generate resolution strategy for specific bottleneck
     */
    private ResolutionStrategy generateResolutionStrategy(BottleneckType type, String component, PerformanceMetrics metrics) {
        ResolutionStrategy strategy = new ResolutionStrategy();
        strategy.setBottleneckType(type);
        strategy.setComponent(component);
        
        List<String> immediateActions = new ArrayList<>();
        List<String> longTermActions = new ArrayList<>();
        
        switch (type) {
            case HIGH_CPU_USAGE:
                immediateActions.add("Implement CPU throttling for non-critical operations");
                immediateActions.add("Enable request queuing to reduce concurrent processing");
                longTermActions.add("Optimize algorithms and reduce computational complexity");
                longTermActions.add("Consider horizontal scaling or load balancing");
                longTermActions.add("Profile and optimize hot code paths");
                break;
                
            case HIGH_MEMORY_USAGE:
                immediateActions.add("Trigger garbage collection");
                immediateActions.add("Clear non-essential caches");
                immediateActions.add("Implement memory usage alerts");
                longTermActions.add("Optimize data structures and reduce memory footprint");
                longTermActions.add("Implement memory pooling for frequently used objects");
                longTermActions.add("Review and fix memory leaks");
                break;
                
            case HIGH_RESPONSE_TIME:
                immediateActions.add("Enable response caching for frequently accessed data");
                immediateActions.add("Implement request timeout to prevent hanging requests");
                longTermActions.add("Optimize database queries and add indexes");
                longTermActions.add("Implement asynchronous processing where possible");
                longTermActions.add("Add CDN for static content delivery");
                break;
                
            case LOCK_CONTENTION:
                immediateActions.add("Reduce lock timeout duration");
                immediateActions.add("Implement lock-free data structures where possible");
                immediateActions.add("Add lock contention monitoring");
                longTermActions.add("Redesign critical sections to minimize lock scope");
                longTermActions.add("Implement optimistic locking strategies");
                longTermActions.add("Consider database-level locking improvements");
                break;
                
            case DATABASE_CONNECTION_POOL:
                immediateActions.add("Increase database connection pool size");
                immediateActions.add("Implement connection pooling timeout");
                immediateActions.add("Add connection pool monitoring");
                longTermActions.add("Optimize database queries to reduce connection time");
                longTermActions.add("Implement connection pooling across multiple databases");
                longTermActions.add("Consider database sharding or read replicas");
                break;
                
            case QUEUE_BACKLOG:
                immediateActions.add("Increase worker thread pool size");
                immediateActions.add("Implement queue size limits and backpressure");
                immediateActions.add("Priority-based queue processing");
                longTermActions.add("Optimize task processing time");
                longTermActions.add("Implement distributed task processing");
                longTermActions.add("Add queue monitoring and alerting");
                break;
                
            case LOW_CACHE_EFFICIENCY:
                immediateActions.add("Increase cache size allocation");
                immediateActions.add("Implement cache warming for critical data");
                immediateActions.add("Review cache eviction policies");
                longTermActions.add("Implement multi-level caching strategy");
                longTermActions.add("Optimize cache key strategies");
                longTermActions.add("Add cache performance monitoring");
                break;
                
            case NETWORK_LATENCY:
                immediateActions.add("Enable response compression");
                immediateActions.add("Implement request batching");
                immediateActions.add("Add network timeout configuration");
                longTermActions.add("Implement CDN for static content");
                longTermActions.add("Optimize network protocols and configurations");
                longTermActions.add("Consider regional deployment for global users");
                break;
                
            default:
                immediateActions.add("Monitor component performance closely");
                longTermActions.add("Conduct detailed performance analysis");
        }
        
        strategy.setImmediateActions(immediateActions);
        strategy.setLongTermActions(longTermActions);
        strategy.setEstimatedImpact(calculateExpectedImpact(type, metrics));
        strategy.setImplementationComplexity(determineImplementationComplexity(type));
        
        return strategy;
    }
    
    /**
     * Generate comprehensive bottleneck report
     */
    private void generateBottleneckReport(List<BottleneckIncident> newBottlenecks) {
        BottleneckReport report = new BottleneckReport();
        report.setGeneratedAt(LocalDateTime.now());
        report.setNewIncidents(newBottlenecks);
        report.setAllActiveIncidents(new ArrayList<>(detectedBottlenecks.values()));
        
        // Prioritize incidents by severity and impact
        List<BottleneckIncident> prioritizedIncidents = report.getAllActiveIncidents().stream()
            .sorted(Comparator.comparing(BottleneckIncident::getSeverity).reversed()
                .thenComparing(incident -> incident.getResolutionStrategy().getEstimatedImpact()).reversed())
            .collect(Collectors.toList());
        
        report.setPrioritizedIncidents(prioritizedIncidents);
        
        // Generate executive summary
        report.setExecutiveSummary(generateExecutiveSummary(report));
        
        // Log critical bottlenecks
        prioritizedIncidents.stream()
            .filter(incident -> incident.getSeverity() == BottleneckSeverity.CRITICAL)
            .forEach(incident -> {
                logger.error("CRITICAL BOTTLENECK: {} in {} - {}", 
                    incident.getType(), incident.getComponent(), 
                    incident.getResolutionStrategy().getImmediateActions().get(0));
            });
        
        // Send report to monitoring system
        sendBottleneckReport(report);
    }
    
    /**
     * Generate executive summary of bottlenecks
     */
    private String generateExecutiveSummary(BottleneckReport report) {
        StringBuilder summary = new StringBuilder();
        
        Map<BottleneckSeverity, Long> severityCount = report.getAllActiveIncidents().stream()
            .collect(Collectors.groupingBy(BottleneckIncident::getSeverity, Collectors.counting()));
        
        summary.append("System Performance Analysis Summary:\n");
        summary.append(String.format("- Total Active Bottlenecks: %d\n", report.getAllActiveIncidents().size()));
        summary.append(String.format("- Critical Issues: %d\n", severityCount.getOrDefault(BottleneckSeverity.CRITICAL, 0L)));
        summary.append(String.format("- High Priority Issues: %d\n", severityCount.getOrDefault(BottleneckSeverity.HIGH, 0L)));
        summary.append(String.format("- Medium Priority Issues: %d\n", severityCount.getOrDefault(BottleneckSeverity.MEDIUM, 0L)));
        
        // Add top recommendations
        if (!report.getPrioritizedIncidents().isEmpty()) {
            BottleneckIncident topIssue = report.getPrioritizedIncidents().get(0);
            summary.append(String.format("\nTop Priority: %s in %s\n", topIssue.getType(), topIssue.getComponent()));
            summary.append(String.format("Immediate Action: %s\n", 
                topIssue.getResolutionStrategy().getImmediateActions().get(0)));
        }
        
        return summary.toString();
    }
    
    /**
     * Update performance metrics for a component
     */
    public void updateComponentMetrics(String component, PerformanceMetrics metrics) {
        componentMetrics.put(component, metrics);
    }
    
    /**
     * Get current bottleneck status
     */
    public BottleneckStatus getCurrentBottleneckStatus() {
        BottleneckStatus status = new BottleneckStatus();
        
        List<BottleneckIncident> activeIncidents = new ArrayList<>(detectedBottlenecks.values());
        status.setActiveBottlenecks(activeIncidents);
        status.setTotalCount(activeIncidents.size());
        
        Map<BottleneckSeverity, Long> severityDistribution = activeIncidents.stream()
            .collect(Collectors.groupingBy(BottleneckIncident::getSeverity, Collectors.counting()));
        
        status.setSeverityDistribution(severityDistribution);
        status.setLastAnalysisTime(LocalDateTime.now());
        
        return status;
    }
    
    /**
     * Mark bottleneck as resolved
     */
    public void markBottleneckResolved(String component, BottleneckType type, String resolution) {
        String incidentKey = component + "_" + type.name();
        BottleneckIncident incident = detectedBottlenecks.get(incidentKey);
        
        if (incident != null) {
            incident.setResolvedAt(LocalDateTime.now());
            incident.setResolution(resolution);
            detectedBottlenecks.remove(incidentKey);
            
            logger.info("Bottleneck resolved: {} in {} - {}", type, component, resolution);
        }
    }
    
    /**
     * Clean up resolved bottlenecks
     */
    private void cleanupResolvedBottlenecks() {
        LocalDateTime cutoff = LocalDateTime.now().minusHours(1);
        
        detectedBottlenecks.entrySet().removeIf(entry -> {
            BottleneckIncident incident = entry.getValue();
            
            // Check if bottleneck conditions no longer exist
            PerformanceMetrics currentMetrics = componentMetrics.get(incident.getComponent());
            if (currentMetrics != null) {
                List<BottleneckType> currentBottlenecks = identifyBottlenecks(incident.getComponent(), currentMetrics);
                
                if (!currentBottlenecks.contains(incident.getType())) {
                    incident.setResolvedAt(LocalDateTime.now());
                    incident.setResolution("Automatically resolved - conditions improved");
                    logger.info("Auto-resolved bottleneck: {} in {}", incident.getType(), incident.getComponent());
                    return true;
                }
            }
            
            return false;
        });
    }
    
    // Helper methods
    private double calculateExpectedImpact(BottleneckType type, PerformanceMetrics metrics) {
        // Calculate expected performance impact (0.0 to 1.0)
        switch (type) {
            case HIGH_CPU_USAGE:
                return Math.min(1.0, metrics.getCpuUsage() / 100.0);
            case HIGH_MEMORY_USAGE:
                return Math.min(1.0, metrics.getMemoryUsage() / 100.0);
            case HIGH_RESPONSE_TIME:
                return Math.min(1.0, metrics.getAverageResponseTime() / 10000.0);
            default:
                return 0.5; // Medium impact
        }
    }
    
    private ImplementationComplexity determineImplementationComplexity(BottleneckType type) {
        switch (type) {
            case HIGH_CPU_USAGE:
            case HIGH_MEMORY_USAGE:
                return ImplementationComplexity.HIGH;
            case LOCK_CONTENTION:
            case DATABASE_CONNECTION_POOL:
                return ImplementationComplexity.MEDIUM;
            case LOW_CACHE_EFFICIENCY:
            case QUEUE_BACKLOG:
                return ImplementationComplexity.LOW;
            default:
                return ImplementationComplexity.MEDIUM;
        }
    }
    
    private void sendBottleneckReport(BottleneckReport report) {
        // Implementation would send report to monitoring system
        // e.g., Slack, email, monitoring dashboard, etc.
    }
}

// Supporting enums and classes
enum BottleneckType {
    HIGH_CPU_USAGE, HIGH_MEMORY_USAGE, HIGH_RESPONSE_TIME, HIGH_ERROR_RATE,
    QUEUE_BACKLOG, DATABASE_CONNECTION_POOL, LOCK_CONTENTION, 
    LOW_CACHE_EFFICIENCY, NETWORK_LATENCY
}

enum BottleneckSeverity {
    LOW, MEDIUM, HIGH, CRITICAL
}

enum ImplementationComplexity {
    LOW, MEDIUM, HIGH
}

// Supporting classes would be defined here (PerformanceMetrics, BottleneckIncident, etc.)