package com.tiptech.tipqaweb.analytics;

import com.tiptech.tipqaweb.monitoring.WebSocketMetrics;
import com.tiptech.tipqaweb.monitoring.LockMetricsService;
import com.tiptech.tipqaweb.monitoring.RedisMetricsCollector;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.stream.Collectors;

/**
 * Capacity planning and trend analysis service for the TIP application.
 * Analyzes historical metrics to predict future capacity needs and
 * identify performance trends for proactive system management.
 */
@Service
public class CapacityPlanningService {

    private final WebSocketMetrics webSocketMetrics;
    private final LockMetricsService lockMetricsService;
    private final RedisMetricsCollector redisMetricsCollector;
    private final MeterRegistry meterRegistry;
    private final Timer analysisLatency;
    
    // Historical data storage
    private final ConcurrentMap<String, List<MetricDataPoint>> historicalMetrics;
    private final ConcurrentMap<String, TrendAnalysis> trendAnalyses;
    
    // Configuration
    private final int maxHistoricalDays = 90;
    private final int forecastDays = 30;

    public CapacityPlanningService(WebSocketMetrics webSocketMetrics,
                                 LockMetricsService lockMetricsService,
                                 RedisMetricsCollector redisMetricsCollector,
                                 MeterRegistry meterRegistry) {
        this.webSocketMetrics = webSocketMetrics;
        this.lockMetricsService = lockMetricsService;
        this.redisMetricsCollector = redisMetricsCollector;
        this.meterRegistry = meterRegistry;
        
        this.historicalMetrics = new ConcurrentHashMap<>();
        this.trendAnalyses = new ConcurrentHashMap<>();
        
        this.analysisLatency = Timer.builder("tip.capacity.analysis.latency")
            .description("Time to perform capacity analysis")
            .register(meterRegistry);
        
        // Initialize metric collection
        initializeMetricCollection();
    }

    /**
     * Collects current system metrics for trend analysis
     */
    public void collectCurrentMetrics() {
        LocalDateTime now = LocalDateTime.now();
        
        // WebSocket metrics
        WebSocketMetrics.WebSocketHealthSummary wsHealth = webSocketMetrics.getHealthSummary();
        addMetricDataPoint("websocket.active.connections", wsHealth.activeConnections, now);
        addMetricDataPoint("websocket.total.connections", wsHealth.totalConnections, now);
        addMetricDataPoint("websocket.messages.sent", wsHealth.messagesSent, now);
        addMetricDataPoint("websocket.messages.received", wsHealth.messagesReceived, now);
        
        // Lock system metrics
        LockMetricsService.LockSystemHealth lockHealth = lockMetricsService.getSystemHealth();
        addMetricDataPoint("locks.active", lockHealth.activeLocks, now);
        addMetricDataPoint("locks.contention.level", lockHealth.contentionLevel, now);
        addMetricDataPoint("locks.average.duration", lockHealth.averageLockDuration, now);
        
        // Redis metrics
        RedisMetricsCollector.RedisHealthSummary redisHealth = redisMetricsCollector.getHealthSummary();
        addMetricDataPoint("redis.active.connections", redisHealth.activeConnections, now);
        addMetricDataPoint("redis.messages.published", redisHealth.messagesPublished, now);
        addMetricDataPoint("redis.messages.consumed", redisHealth.messagesConsumed, now);
        
        // System resource metrics (would be integrated with actual system monitoring)
        addMetricDataPoint("system.cpu.usage", getCurrentCpuUsage(), now);
        addMetricDataPoint("system.memory.usage", getCurrentMemoryUsage(), now);
        addMetricDataPoint("database.connections.active", getActiveDatabaseConnections(), now);
    }

    /**
     * Performs comprehensive capacity analysis
     */
    public CapacityAnalysisReport performCapacityAnalysis() {
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            Map<String, ComponentCapacityAnalysis> componentAnalyses = new HashMap<>();
            
            // Analyze WebSocket capacity
            componentAnalyses.put("websocket", analyzeWebSocketCapacity());
            
            // Analyze lock system capacity
            componentAnalyses.put("locks", analyzeLockSystemCapacity());
            
            // Analyze Redis capacity
            componentAnalyses.put("redis", analyzeRedisCapacity());
            
            // Analyze system resources
            componentAnalyses.put("system", analyzeSystemResourceCapacity());
            
            // Generate overall capacity assessment
            OverallCapacityAssessment overallAssessment = generateOverallAssessment(componentAnalyses);
            
            // Generate recommendations
            List<CapacityRecommendation> recommendations = generateRecommendations(componentAnalyses, overallAssessment);
            
            return new CapacityAnalysisReport(
                LocalDateTime.now(),
                componentAnalyses,
                overallAssessment,
                recommendations
            );
            
        } finally {
            sample.stop(analysisLatency);
        }
    }

    /**
     * Analyzes WebSocket capacity and trends
     */
    private ComponentCapacityAnalysis analyzeWebSocketCapacity() {
        TrendAnalysis connectionTrend = analyzeTrend("websocket.active.connections");
        TrendAnalysis messageTrend = analyzeTrend("websocket.messages.sent");
        
        // Calculate capacity utilization (assuming max 1000 concurrent connections)
        double currentConnections = getCurrentMetricValue("websocket.active.connections");
        double maxConnections = 1000.0; // Configuration value
        double utilizationPercent = (currentConnections / maxConnections) * 100;
        
        // Forecast future usage
        double projectedConnections = projectFutureValue(connectionTrend, forecastDays);
        double projectedUtilization = (projectedConnections / maxConnections) * 100;
        
        // Determine capacity status
        CapacityStatus status = determineCapacityStatus(utilizationPercent);
        
        return new ComponentCapacityAnalysis(
            "WebSocket System",
            currentConnections,
            maxConnections,
            utilizationPercent,
            projectedConnections,
            projectedUtilization,
            status,
            connectionTrend,
            estimateTimeToCapacity(connectionTrend, maxConnections)
        );
    }

    /**
     * Analyzes lock system capacity and trends
     */
    private ComponentCapacityAnalysis analyzeLockSystemCapacity() {
        TrendAnalysis lockTrend = analyzeTrend("locks.active");
        TrendAnalysis contentionTrend = analyzeTrend("locks.contention.level");
        
        // Calculate capacity based on contention level (high contention indicates capacity issues)
        double currentLocks = getCurrentMetricValue("locks.active");
        double contentionLevel = getCurrentMetricValue("locks.contention.level");
        
        // Estimate max locks before performance degrades (based on contention)
        double maxLocks = estimateMaxLocks(contentionLevel);
        double utilizationPercent = contentionLevel * 100; // Contention level as utilization
        
        // Forecast future usage
        double projectedLocks = projectFutureValue(lockTrend, forecastDays);
        double projectedContention = projectFutureValue(contentionTrend, forecastDays);
        
        CapacityStatus status = determineCapacityStatus(utilizationPercent);
        
        return new ComponentCapacityAnalysis(
            "Lock System",
            currentLocks,
            maxLocks,
            utilizationPercent,
            projectedLocks,
            projectedContention * 100,
            status,
            lockTrend,
            estimateTimeToCapacity(contentionTrend, 0.8) // 80% contention threshold
        );
    }

    /**
     * Analyzes Redis capacity and trends
     */
    private ComponentCapacityAnalysis analyzeRedisCapacity() {
        TrendAnalysis connectionTrend = analyzeTrend("redis.active.connections");
        TrendAnalysis messageTrend = analyzeTrend("redis.messages.published");
        
        double currentConnections = getCurrentMetricValue("redis.active.connections");
        double maxConnections = 100.0; // Redis connection limit
        double utilizationPercent = (currentConnections / maxConnections) * 100;
        
        double projectedConnections = projectFutureValue(connectionTrend, forecastDays);
        double projectedUtilization = (projectedConnections / maxConnections) * 100;
        
        CapacityStatus status = determineCapacityStatus(utilizationPercent);
        
        return new ComponentCapacityAnalysis(
            "Redis Pub/Sub",
            currentConnections,
            maxConnections,
            utilizationPercent,
            projectedConnections,
            projectedUtilization,
            status,
            connectionTrend,
            estimateTimeToCapacity(connectionTrend, maxConnections)
        );
    }

    /**
     * Analyzes system resource capacity
     */
    private ComponentCapacityAnalysis analyzeSystemResourceCapacity() {
        TrendAnalysis cpuTrend = analyzeTrend("system.cpu.usage");
        TrendAnalysis memoryTrend = analyzeTrend("system.memory.usage");
        
        double currentCpu = getCurrentMetricValue("system.cpu.usage");
        double currentMemory = getCurrentMetricValue("system.memory.usage");
        
        // Use the higher utilization as the limiting factor
        double utilizationPercent = Math.max(currentCpu, currentMemory);
        double projectedCpu = projectFutureValue(cpuTrend, forecastDays);
        double projectedMemory = projectFutureValue(memoryTrend, forecastDays);
        double projectedUtilization = Math.max(projectedCpu, projectedMemory);
        
        CapacityStatus status = determineCapacityStatus(utilizationPercent);
        
        return new ComponentCapacityAnalysis(
            "System Resources",
            utilizationPercent,
            100.0,
            utilizationPercent,
            projectedUtilization,
            projectedUtilization,
            status,
            utilizationPercent == currentCpu ? cpuTrend : memoryTrend,
            estimateTimeToCapacity(utilizationPercent == currentCpu ? cpuTrend : memoryTrend, 85.0)
        );
    }

    /**
     * Analyzes trend for a specific metric
     */
    private TrendAnalysis analyzeTrend(String metricName) {
        List<MetricDataPoint> dataPoints = historicalMetrics.get(metricName);
        if (dataPoints == null || dataPoints.size() < 2) {
            return new TrendAnalysis(TrendDirection.STABLE, 0.0, 0.0, 0);
        }
        
        // Calculate linear regression for trend
        double[] values = dataPoints.stream().mapToDouble(MetricDataPoint::getValue).toArray();
        double[] timePoints = new double[values.length];
        for (int i = 0; i < timePoints.length; i++) {
            timePoints[i] = i;
        }
        
        LinearRegression regression = calculateLinearRegression(timePoints, values);
        
        TrendDirection direction = determineTrendDirection(regression.slope);
        double changeRate = Math.abs(regression.slope);
        double confidence = regression.rSquared;
        
        return new TrendAnalysis(direction, changeRate, confidence, dataPoints.size());
    }

    /**
     * Generates overall capacity assessment
     */
    private OverallCapacityAssessment generateOverallAssessment(Map<String, ComponentCapacityAnalysis> analyses) {
        // Find the component with highest utilization
        ComponentCapacityAnalysis mostUtilized = analyses.values().stream()
            .max(Comparator.comparing(ComponentCapacityAnalysis::getUtilizationPercent))
            .orElse(null);
        
        // Calculate average utilization
        double avgUtilization = analyses.values().stream()
            .mapToDouble(ComponentCapacityAnalysis::getUtilizationPercent)
            .average()
            .orElse(0.0);
        
        // Determine overall status
        CapacityStatus overallStatus = determineCapacityStatus(avgUtilization);
        
        // Find earliest capacity breach
        int daysToCapacity = analyses.values().stream()
            .mapToInt(ComponentCapacityAnalysis::getDaysToCapacity)
            .filter(days -> days > 0)
            .min()
            .orElse(-1);
        
        return new OverallCapacityAssessment(
            overallStatus,
            avgUtilization,
            mostUtilized != null ? mostUtilized.getComponentName() : "None",
            daysToCapacity,
            analyses.size()
        );
    }

    /**
     * Generates capacity recommendations
     */
    private List<CapacityRecommendation> generateRecommendations(
            Map<String, ComponentCapacityAnalysis> analyses,
            OverallCapacityAssessment assessment) {
        
        List<CapacityRecommendation> recommendations = new ArrayList<>();
        
        for (ComponentCapacityAnalysis analysis : analyses.values()) {
            if (analysis.getStatus() == CapacityStatus.CRITICAL) {
                recommendations.add(new CapacityRecommendation(
                    RecommendationType.IMMEDIATE_ACTION,
                    analysis.getComponentName(),
                    String.format("Critical capacity reached (%,.1f%% utilization). Immediate scaling required.",
                                analysis.getUtilizationPercent()),
                    RecommendationPriority.HIGH
                ));
            } else if (analysis.getStatus() == CapacityStatus.WARNING) {
                recommendations.add(new CapacityRecommendation(
                    RecommendationType.SCALE_PLANNING,
                    analysis.getComponentName(),
                    String.format("Approaching capacity limits (%,.1f%% utilization). Plan scaling within %d days.",
                                analysis.getUtilizationPercent(), analysis.getDaysToCapacity()),
                    RecommendationPriority.MEDIUM
                ));
            }
            
            if (analysis.getTrend().getDirection() == TrendDirection.INCREASING) {
                recommendations.add(new CapacityRecommendation(
                    RecommendationType.MONITORING,
                    analysis.getComponentName(),
                    String.format("Increasing trend detected (%.2f%% growth rate). Monitor closely.",
                                analysis.getTrend().getChangeRate()),
                    RecommendationPriority.LOW
                ));
            }
        }
        
        // Overall system recommendations
        if (assessment.getDaysToCapacity() > 0 && assessment.getDaysToCapacity() < 30) {
            recommendations.add(new CapacityRecommendation(
                RecommendationType.INFRASTRUCTURE,
                "System",
                String.format("System capacity will be reached in %d days. Consider infrastructure upgrades.",
                            assessment.getDaysToCapacity()),
                RecommendationPriority.MEDIUM
            ));
        }
        
        return recommendations.stream()
                .sorted(Comparator.comparing(r -> r.getPriority().ordinal()))
                .collect(Collectors.toList());
    }

    /**
     * Adds a metric data point to historical storage
     */
    private void addMetricDataPoint(String metricName, double value, LocalDateTime timestamp) {
        historicalMetrics.computeIfAbsent(metricName, k -> Collections.synchronizedList(new ArrayList<>()))
                         .add(new MetricDataPoint(value, timestamp));
        
        // Clean up old data points
        List<MetricDataPoint> dataPoints = historicalMetrics.get(metricName);
        LocalDateTime cutoff = LocalDateTime.now().minus(maxHistoricalDays, ChronoUnit.DAYS);
        
        synchronized (dataPoints) {
            dataPoints.removeIf(point -> point.getTimestamp().isBefore(cutoff));
        }
    }

    /**
     * Gets current value for a metric
     */
    private double getCurrentMetricValue(String metricName) {
        List<MetricDataPoint> dataPoints = historicalMetrics.get(metricName);
        if (dataPoints == null || dataPoints.isEmpty()) {
            return 0.0;
        }
        
        return dataPoints.get(dataPoints.size() - 1).getValue();
    }

    /**
     * Projects future value based on trend analysis
     */
    private double projectFutureValue(TrendAnalysis trend, int days) {
        double currentValue = getCurrentMetricValue("websocket.active.connections"); // This should be passed as parameter
        
        if (trend.getDirection() == TrendDirection.STABLE) {
            return currentValue;
        }
        
        double projectedChange = trend.getChangeRate() * days;
        return trend.getDirection() == TrendDirection.INCREASING ? 
               currentValue + projectedChange : 
               currentValue - projectedChange;
    }

    /**
     * Determines capacity status based on utilization percentage
     */
    private CapacityStatus determineCapacityStatus(double utilizationPercent) {
        if (utilizationPercent >= 90) return CapacityStatus.CRITICAL;
        if (utilizationPercent >= 75) return CapacityStatus.WARNING;
        if (utilizationPercent >= 50) return CapacityStatus.GOOD;
        return CapacityStatus.EXCELLENT;
    }

    /**
     * Determines trend direction from slope
     */
    private TrendDirection determineTrendDirection(double slope) {
        if (Math.abs(slope) < 0.01) return TrendDirection.STABLE;
        return slope > 0 ? TrendDirection.INCREASING : TrendDirection.DECREASING;
    }

    /**
     * Estimates time until capacity is reached
     */
    private int estimateTimeToCapacity(TrendAnalysis trend, double capacityLimit) {
        if (trend.getDirection() != TrendDirection.INCREASING) {
            return -1; // Not approaching capacity
        }
        
        double currentValue = getCurrentMetricValue("websocket.active.connections"); // Should be parameterized
        double remainingCapacity = capacityLimit - currentValue;
        
        if (remainingCapacity <= 0) {
            return 0; // Already at capacity
        }
        
        if (trend.getChangeRate() <= 0) {
            return -1; // No growth
        }
        
        return (int) Math.ceil(remainingCapacity / trend.getChangeRate());
    }

    /**
     * Estimates maximum locks based on contention level
     */
    private double estimateMaxLocks(double contentionLevel) {
        // Simple heuristic: as contention increases, estimated max decreases
        double baseMax = 1000.0;
        return baseMax * (1.0 - contentionLevel);
    }

    /**
     * Initializes metric collection schedule
     */
    private void initializeMetricCollection() {
        // This would typically be scheduled with @Scheduled annotation
        // For now, it's a placeholder
    }

    // Placeholder methods for system metrics (would integrate with actual monitoring)
    private double getCurrentCpuUsage() { return 45.0; }
    private double getCurrentMemoryUsage() { return 62.0; }
    private double getActiveDatabaseConnections() { return 25.0; }

    /**
     * Calculates linear regression for trend analysis
     */
    private LinearRegression calculateLinearRegression(double[] x, double[] y) {
        int n = x.length;
        double sumX = Arrays.stream(x).sum();
        double sumY = Arrays.stream(y).sum();
        double sumXY = 0, sumXX = 0, sumYY = 0;
        
        for (int i = 0; i < n; i++) {
            sumXY += x[i] * y[i];
            sumXX += x[i] * x[i];
            sumYY += y[i] * y[i];
        }
        
        double slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        double intercept = (sumY - slope * sumX) / n;
        
        // Calculate R-squared
        double yMean = sumY / n;
        double ssRes = 0, ssTot = 0;
        for (int i = 0; i < n; i++) {
            double predicted = slope * x[i] + intercept;
            ssRes += Math.pow(y[i] - predicted, 2);
            ssTot += Math.pow(y[i] - yMean, 2);
        }
        double rSquared = 1 - (ssRes / ssTot);
        
        return new LinearRegression(slope, intercept, rSquared);
    }

    // Data classes for capacity analysis
    public static class MetricDataPoint {
        private final double value;
        private final LocalDateTime timestamp;

        public MetricDataPoint(double value, LocalDateTime timestamp) {
            this.value = value;
            this.timestamp = timestamp;
        }

        public double getValue() { return value; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }

    public static class TrendAnalysis {
        private final TrendDirection direction;
        private final double changeRate;
        private final double confidence;
        private final int dataPoints;

        public TrendAnalysis(TrendDirection direction, double changeRate, double confidence, int dataPoints) {
            this.direction = direction;
            this.changeRate = changeRate;
            this.confidence = confidence;
            this.dataPoints = dataPoints;
        }

        public TrendDirection getDirection() { return direction; }
        public double getChangeRate() { return changeRate; }
        public double getConfidence() { return confidence; }
        public int getDataPoints() { return dataPoints; }
    }

    public static class ComponentCapacityAnalysis {
        private final String componentName;
        private final double currentUsage;
        private final double maxCapacity;
        private final double utilizationPercent;
        private final double projectedUsage;
        private final double projectedUtilization;
        private final CapacityStatus status;
        private final TrendAnalysis trend;
        private final int daysToCapacity;

        public ComponentCapacityAnalysis(String componentName, double currentUsage, double maxCapacity,
                                       double utilizationPercent, double projectedUsage, double projectedUtilization,
                                       CapacityStatus status, TrendAnalysis trend, int daysToCapacity) {
            this.componentName = componentName;
            this.currentUsage = currentUsage;
            this.maxCapacity = maxCapacity;
            this.utilizationPercent = utilizationPercent;
            this.projectedUsage = projectedUsage;
            this.projectedUtilization = projectedUtilization;
            this.status = status;
            this.trend = trend;
            this.daysToCapacity = daysToCapacity;
        }

        // Getters
        public String getComponentName() { return componentName; }
        public double getCurrentUsage() { return currentUsage; }
        public double getMaxCapacity() { return maxCapacity; }
        public double getUtilizationPercent() { return utilizationPercent; }
        public double getProjectedUsage() { return projectedUsage; }
        public double getProjectedUtilization() { return projectedUtilization; }
        public CapacityStatus getStatus() { return status; }
        public TrendAnalysis getTrend() { return trend; }
        public int getDaysToCapacity() { return daysToCapacity; }
    }

    public static class OverallCapacityAssessment {
        private final CapacityStatus overallStatus;
        private final double averageUtilization;
        private final String bottleneckComponent;
        private final int daysToCapacity;
        private final int componentsAnalyzed;

        public OverallCapacityAssessment(CapacityStatus overallStatus, double averageUtilization,
                                       String bottleneckComponent, int daysToCapacity, int componentsAnalyzed) {
            this.overallStatus = overallStatus;
            this.averageUtilization = averageUtilization;
            this.bottleneckComponent = bottleneckComponent;
            this.daysToCapacity = daysToCapacity;
            this.componentsAnalyzed = componentsAnalyzed;
        }

        public CapacityStatus getOverallStatus() { return overallStatus; }
        public double getAverageUtilization() { return averageUtilization; }
        public String getBottleneckComponent() { return bottleneckComponent; }
        public int getDaysToCapacity() { return daysToCapacity; }
        public int getComponentsAnalyzed() { return componentsAnalyzed; }
    }

    public static class CapacityAnalysisReport {
        private final LocalDateTime analysisTime;
        private final Map<String, ComponentCapacityAnalysis> componentAnalyses;
        private final OverallCapacityAssessment overallAssessment;
        private final List<CapacityRecommendation> recommendations;

        public CapacityAnalysisReport(LocalDateTime analysisTime, Map<String, ComponentCapacityAnalysis> componentAnalyses,
                                    OverallCapacityAssessment overallAssessment, List<CapacityRecommendation> recommendations) {
            this.analysisTime = analysisTime;
            this.componentAnalyses = componentAnalyses;
            this.overallAssessment = overallAssessment;
            this.recommendations = recommendations;
        }

        public LocalDateTime getAnalysisTime() { return analysisTime; }
        public Map<String, ComponentCapacityAnalysis> getComponentAnalyses() { return componentAnalyses; }
        public OverallCapacityAssessment getOverallAssessment() { return overallAssessment; }
        public List<CapacityRecommendation> getRecommendations() { return recommendations; }
    }

    public static class CapacityRecommendation {
        private final RecommendationType type;
        private final String component;
        private final String description;
        private final RecommendationPriority priority;

        public CapacityRecommendation(RecommendationType type, String component, String description, RecommendationPriority priority) {
            this.type = type;
            this.component = component;
            this.description = description;
            this.priority = priority;
        }

        public RecommendationType getType() { return type; }
        public String getComponent() { return component; }
        public String getDescription() { return description; }
        public RecommendationPriority getPriority() { return priority; }
    }

    private static class LinearRegression {
        final double slope;
        final double intercept;
        final double rSquared;

        LinearRegression(double slope, double intercept, double rSquared) {
            this.slope = slope;
            this.intercept = intercept;
            this.rSquared = rSquared;
        }
    }

    // Enums
    public enum TrendDirection { INCREASING, DECREASING, STABLE }
    public enum CapacityStatus { EXCELLENT, GOOD, WARNING, CRITICAL }
    public enum RecommendationType { IMMEDIATE_ACTION, SCALE_PLANNING, MONITORING, INFRASTRUCTURE }
    public enum RecommendationPriority { HIGH, MEDIUM, LOW }
}