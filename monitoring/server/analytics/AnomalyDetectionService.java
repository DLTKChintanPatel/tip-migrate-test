package com.tiptech.tipqaweb.analytics;

import com.tiptech.tipqaweb.alerting.AlertService;
import com.tiptech.tipqaweb.logging.StructuredLogger;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.stream.Collectors;

/**
 * Automated anomaly detection service for the TIP monitoring system.
 * Uses statistical analysis and machine learning techniques to identify
 * unusual patterns in system behavior and automatically trigger alerts.
 */
@Service
public class AnomalyDetectionService {

    private final AlertService alertService;
    private final StructuredLogger structuredLogger;
    private final MeterRegistry meterRegistry;
    
    // Metrics
    private final Counter anomaliesDetected;
    private final Counter falsePositives;
    private final Timer detectionLatency;
    
    // Anomaly detection models
    private final ConcurrentMap<String, AnomalyDetectionModel> detectionModels;
    private final ConcurrentMap<String, List<MetricObservation>> metricHistory;
    private final ConcurrentMap<String, AnomalyStatistics> anomalyStats;
    
    // Configuration
    private final double standardDeviationThreshold = 2.5;
    private final int minimumSampleSize = 30;
    private final int maxHistorySize = 1000;
    private final double falsePositiveThreshold = 0.1;

    public AnomalyDetectionService(AlertService alertService, StructuredLogger structuredLogger, 
                                 MeterRegistry meterRegistry) {
        this.alertService = alertService;
        this.structuredLogger = structuredLogger;
        this.meterRegistry = meterRegistry;
        
        this.detectionModels = new ConcurrentHashMap<>();
        this.metricHistory = new ConcurrentHashMap<>();
        this.anomalyStats = new ConcurrentHashMap<>();
        
        // Initialize metrics
        this.anomaliesDetected = Counter.builder("tip.anomalies.detected")
            .description("Number of anomalies detected")
            .register(meterRegistry);
            
        this.falsePositives = Counter.builder("tip.anomalies.false.positives")
            .description("Number of false positive anomalies")
            .register(meterRegistry);
            
        this.detectionLatency = Timer.builder("tip.anomalies.detection.latency")
            .description("Time to detect anomalies")
            .register(meterRegistry);
        
        // Initialize detection models
        initializeDetectionModels();
    }

    /**
     * Processes a metric observation and checks for anomalies
     */
    public void processMetricObservation(String metricName, double value, LocalDateTime timestamp, 
                                       Map<String, Object> context) {
        
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            // Add to history
            addMetricObservation(metricName, value, timestamp, context);
            
            // Get or create detection model
            AnomalyDetectionModel model = getOrCreateDetectionModel(metricName);
            
            // Update model with new observation
            model.updateModel(value, timestamp);
            
            // Check for anomaly
            AnomalyDetectionResult result = model.detectAnomaly(value, timestamp, context);
            
            if (result.isAnomaly()) {
                handleAnomalyDetection(metricName, result);
            }
            
            // Update model statistics
            updateModelStatistics(metricName, result);
            
        } finally {
            sample.stop(detectionLatency);
        }
    }

    /**
     * Performs batch anomaly detection on historical data
     */
    public List<AnomalyDetectionResult> detectHistoricalAnomalies(String metricName, 
                                                                 LocalDateTime startTime, 
                                                                 LocalDateTime endTime) {
        
        List<MetricObservation> observations = getMetricObservations(metricName, startTime, endTime);
        if (observations.isEmpty()) {
            return new ArrayList<>();
        }
        
        AnomalyDetectionModel model = getOrCreateDetectionModel(metricName);
        List<AnomalyDetectionResult> anomalies = new ArrayList<>();
        
        for (MetricObservation observation : observations) {
            AnomalyDetectionResult result = model.detectAnomaly(
                observation.getValue(), 
                observation.getTimestamp(), 
                observation.getContext()
            );
            
            if (result.isAnomaly()) {
                anomalies.add(result);
            }
        }
        
        return anomalies;
    }

    /**
     * Gets anomaly detection summary for a metric
     */
    public AnomalySummary getAnomalySummary(String metricName) {
        AnomalyStatistics stats = anomalyStats.get(metricName);
        AnomalyDetectionModel model = detectionModels.get(metricName);
        
        if (stats == null || model == null) {
            return new AnomalySummary(metricName, 0, 0, 0, 0.0, null, null);
        }
        
        return new AnomalySummary(
            metricName,
            stats.getTotalObservations(),
            stats.getAnomaliesDetected(),
            stats.getFalsePositives(),
            stats.getFalsePositiveRate(),
            stats.getLastAnomalyTime(),
            model.getModelStatistics()
        );
    }

    /**
     * Configures anomaly detection sensitivity for a metric
     */
    public void configureAnomalyDetection(String metricName, AnomalyDetectionConfig config) {
        AnomalyDetectionModel model = getOrCreateDetectionModel(metricName);
        model.configure(config);
        
        structuredLogger.info("ANOMALY_CONFIG_UPDATED", 
            String.format("Anomaly detection configuration updated for metric: %s", metricName),
            Map.of("metricName", metricName, "config", config));
    }

    /**
     * Marks an anomaly as a false positive for model learning
     */
    public void markFalsePositive(String metricName, LocalDateTime timestamp) {
        AnomalyStatistics stats = anomalyStats.get(metricName);
        if (stats != null) {
            stats.incrementFalsePositives();
            falsePositives.increment(io.micrometer.core.instrument.Tags.of("metric", metricName));
        }
        
        // Update model to learn from false positive
        AnomalyDetectionModel model = detectionModels.get(metricName);
        if (model != null) {
            model.learnFromFalsePositive(timestamp);
        }
        
        structuredLogger.info("ANOMALY_FALSE_POSITIVE", 
            String.format("Anomaly marked as false positive: %s at %s", metricName, timestamp),
            Map.of("metricName", metricName, "timestamp", timestamp));
    }

    /**
     * Gets current anomaly detection models
     */
    public Map<String, ModelStatistics> getDetectionModelStatistics() {
        Map<String, ModelStatistics> modelStats = new HashMap<>();
        
        detectionModels.forEach((metricName, model) -> {
            modelStats.put(metricName, model.getModelStatistics());
        });
        
        return modelStats;
    }

    /**
     * Initializes default detection models for key metrics
     */
    private void initializeDetectionModels() {
        // WebSocket metrics
        createDetectionModel("websocket.active.connections", AnomalyDetectionType.STATISTICAL);
        createDetectionModel("websocket.connection.failures", AnomalyDetectionType.THRESHOLD);
        createDetectionModel("websocket.message.latency", AnomalyDetectionType.STATISTICAL);
        
        // Lock system metrics
        createDetectionModel("locks.active", AnomalyDetectionType.STATISTICAL);
        createDetectionModel("locks.contention.level", AnomalyDetectionType.THRESHOLD);
        createDetectionModel("locks.average.duration", AnomalyDetectionType.STATISTICAL);
        
        // Redis metrics
        createDetectionModel("redis.connection.failures", AnomalyDetectionType.THRESHOLD);
        createDetectionModel("redis.message.latency", AnomalyDetectionType.STATISTICAL);
        
        // System metrics
        createDetectionModel("system.cpu.usage", AnomalyDetectionType.STATISTICAL);
        createDetectionModel("system.memory.usage", AnomalyDetectionType.STATISTICAL);
    }

    /**
     * Creates a detection model for a specific metric
     */
    private void createDetectionModel(String metricName, AnomalyDetectionType type) {
        AnomalyDetectionConfig config = new AnomalyDetectionConfig(
            type, standardDeviationThreshold, minimumSampleSize
        );
        
        AnomalyDetectionModel model = new AnomalyDetectionModel(metricName, config);
        detectionModels.put(metricName, model);
        anomalyStats.put(metricName, new AnomalyStatistics());
    }

    /**
     * Gets or creates a detection model for a metric
     */
    private AnomalyDetectionModel getOrCreateDetectionModel(String metricName) {
        return detectionModels.computeIfAbsent(metricName, name -> {
            AnomalyDetectionConfig config = new AnomalyDetectionConfig(
                AnomalyDetectionType.STATISTICAL, standardDeviationThreshold, minimumSampleSize
            );
            
            anomalyStats.put(name, new AnomalyStatistics());
            return new AnomalyDetectionModel(name, config);
        });
    }

    /**
     * Adds a metric observation to history
     */
    private void addMetricObservation(String metricName, double value, LocalDateTime timestamp, 
                                    Map<String, Object> context) {
        
        List<MetricObservation> history = metricHistory.computeIfAbsent(
            metricName, k -> Collections.synchronizedList(new ArrayList<>())
        );
        
        synchronized (history) {
            history.add(new MetricObservation(value, timestamp, context));
            
            // Limit history size
            if (history.size() > maxHistorySize) {
                history.subList(0, history.size() - maxHistorySize).clear();
            }
        }
    }

    /**
     * Gets metric observations for a time range
     */
    private List<MetricObservation> getMetricObservations(String metricName, 
                                                         LocalDateTime startTime, 
                                                         LocalDateTime endTime) {
        
        List<MetricObservation> history = metricHistory.get(metricName);
        if (history == null) {
            return new ArrayList<>();
        }
        
        return history.stream()
            .filter(obs -> obs.getTimestamp().isAfter(startTime) && obs.getTimestamp().isBefore(endTime))
            .collect(Collectors.toList());
    }

    /**
     * Handles anomaly detection
     */
    private void handleAnomalyDetection(String metricName, AnomalyDetectionResult result) {
        anomaliesDetected.increment(io.micrometer.core.instrument.Tags.of("metric", metricName));
        
        // Log anomaly
        Map<String, Object> logData = new HashMap<>();
        logData.put("metricName", metricName);
        logData.put("anomalyValue", result.getObservedValue());
        logData.put("expectedRange", result.getExpectedRange());
        logData.put("severity", result.getSeverity().name());
        logData.put("confidence", result.getConfidence());
        
        structuredLogger.warn("ANOMALY_DETECTED", 
            String.format("Anomaly detected in %s: observed %.2f, expected %s", 
                         metricName, result.getObservedValue(), result.getExpectedRange()),
            logData);
        
        // Trigger alert based on severity
        AlertService.AlertSeverity alertSeverity = mapToAlertSeverity(result.getSeverity());
        
        alertService.triggerAlert(
            AlertService.AlertType.PERFORMANCE_DEGRADATION,
            String.format("Anomaly Detected: %s", metricName),
            String.format("Unusual behavior detected in %s. Observed value: %.2f, Expected range: %s", 
                         metricName, result.getObservedValue(), result.getExpectedRange()),
            alertSeverity,
            logData
        );
    }

    /**
     * Updates model statistics
     */
    private void updateModelStatistics(String metricName, AnomalyDetectionResult result) {
        AnomalyStatistics stats = anomalyStats.get(metricName);
        if (stats != null) {
            stats.incrementTotalObservations();
            
            if (result.isAnomaly()) {
                stats.incrementAnomaliesDetected();
                stats.setLastAnomalyTime(LocalDateTime.now());
            }
        }
    }

    /**
     * Maps anomaly severity to alert severity
     */
    private AlertService.AlertSeverity mapToAlertSeverity(AnomalySeverity severity) {
        switch (severity) {
            case CRITICAL: return AlertService.AlertSeverity.CRITICAL;
            case HIGH: return AlertService.AlertSeverity.HIGH;
            case MEDIUM: return AlertService.AlertSeverity.MEDIUM;
            case LOW: return AlertService.AlertSeverity.LOW;
            default: return AlertService.AlertSeverity.MEDIUM;
        }
    }

    // Data classes and models
    public static class AnomalyDetectionModel {
        private final String metricName;
        private AnomalyDetectionConfig config;
        private final List<Double> historicalValues;
        private double mean;
        private double standardDeviation;
        private int sampleCount;
        private LocalDateTime lastUpdate;

        public AnomalyDetectionModel(String metricName, AnomalyDetectionConfig config) {
            this.metricName = metricName;
            this.config = config;
            this.historicalValues = Collections.synchronizedList(new ArrayList<>());
            this.mean = 0.0;
            this.standardDeviation = 0.0;
            this.sampleCount = 0;
            this.lastUpdate = LocalDateTime.now();
        }

        public void updateModel(double value, LocalDateTime timestamp) {
            synchronized (historicalValues) {
                historicalValues.add(value);
                
                // Limit historical values
                if (historicalValues.size() > config.getMaxHistorySize()) {
                    historicalValues.remove(0);
                }
                
                // Recalculate statistics
                if (historicalValues.size() >= config.getMinimumSampleSize()) {
                    calculateStatistics();
                }
                
                sampleCount++;
                lastUpdate = timestamp;
            }
        }

        public AnomalyDetectionResult detectAnomaly(double value, LocalDateTime timestamp, 
                                                   Map<String, Object> context) {
            
            if (historicalValues.size() < config.getMinimumSampleSize()) {
                return new AnomalyDetectionResult(false, value, null, AnomalySeverity.LOW, 0.0);
            }
            
            switch (config.getDetectionType()) {
                case STATISTICAL:
                    return detectStatisticalAnomaly(value, timestamp, context);
                case THRESHOLD:
                    return detectThresholdAnomaly(value, timestamp, context);
                case SEASONAL:
                    return detectSeasonalAnomaly(value, timestamp, context);
                default:
                    return new AnomalyDetectionResult(false, value, null, AnomalySeverity.LOW, 0.0);
            }
        }

        public void configure(AnomalyDetectionConfig newConfig) {
            this.config = newConfig;
        }

        public void learnFromFalsePositive(LocalDateTime timestamp) {
            // Adjust model parameters to reduce false positives
            config.setSensitivityThreshold(config.getSensitivityThreshold() * 1.1);
        }

        public ModelStatistics getModelStatistics() {
            return new ModelStatistics(
                metricName,
                sampleCount,
                mean,
                standardDeviation,
                lastUpdate,
                config.getDetectionType()
            );
        }

        private void calculateStatistics() {
            synchronized (historicalValues) {
                mean = historicalValues.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
                
                double variance = historicalValues.stream()
                    .mapToDouble(val -> Math.pow(val - mean, 2))
                    .average()
                    .orElse(0.0);
                
                standardDeviation = Math.sqrt(variance);
            }
        }

        private AnomalyDetectionResult detectStatisticalAnomaly(double value, LocalDateTime timestamp, 
                                                              Map<String, Object> context) {
            
            double zScore = Math.abs((value - mean) / standardDeviation);
            boolean isAnomaly = zScore > config.getSensitivityThreshold();
            
            String expectedRange = String.format("%.2f ± %.2f", mean, standardDeviation * config.getSensitivityThreshold());
            AnomalySeverity severity = determineSeverity(zScore, config.getSensitivityThreshold());
            double confidence = Math.min(zScore / config.getSensitivityThreshold(), 1.0);
            
            return new AnomalyDetectionResult(isAnomaly, value, expectedRange, severity, confidence);
        }

        private AnomalyDetectionResult detectThresholdAnomaly(double value, LocalDateTime timestamp, 
                                                            Map<String, Object> context) {
            
            // Simple threshold-based detection
            double upperThreshold = mean + (standardDeviation * config.getSensitivityThreshold());
            double lowerThreshold = mean - (standardDeviation * config.getSensitivityThreshold());
            
            boolean isAnomaly = value > upperThreshold || value < lowerThreshold;
            String expectedRange = String.format("%.2f - %.2f", lowerThreshold, upperThreshold);
            
            AnomalySeverity severity = AnomalySeverity.MEDIUM;
            double confidence = 0.8;
            
            return new AnomalyDetectionResult(isAnomaly, value, expectedRange, severity, confidence);
        }

        private AnomalyDetectionResult detectSeasonalAnomaly(double value, LocalDateTime timestamp, 
                                                           Map<String, Object> context) {
            
            // Placeholder for seasonal anomaly detection
            // Would implement more sophisticated seasonal analysis
            return detectStatisticalAnomaly(value, timestamp, context);
        }

        private AnomalySeverity determineSeverity(double zScore, double threshold) {
            if (zScore > threshold * 2) return AnomalySeverity.CRITICAL;
            if (zScore > threshold * 1.5) return AnomalySeverity.HIGH;
            if (zScore > threshold) return AnomalySeverity.MEDIUM;
            return AnomalySeverity.LOW;
        }
    }

    public static class AnomalyDetectionConfig {
        private AnomalyDetectionType detectionType;
        private double sensitivityThreshold;
        private int minimumSampleSize;
        private int maxHistorySize;

        public AnomalyDetectionConfig(AnomalyDetectionType detectionType, double sensitivityThreshold, 
                                    int minimumSampleSize) {
            this.detectionType = detectionType;
            this.sensitivityThreshold = sensitivityThreshold;
            this.minimumSampleSize = minimumSampleSize;
            this.maxHistorySize = 1000;
        }

        // Getters and setters
        public AnomalyDetectionType getDetectionType() { return detectionType; }
        public void setDetectionType(AnomalyDetectionType detectionType) { this.detectionType = detectionType; }
        
        public double getSensitivityThreshold() { return sensitivityThreshold; }
        public void setSensitivityThreshold(double sensitivityThreshold) { this.sensitivityThreshold = sensitivityThreshold; }
        
        public int getMinimumSampleSize() { return minimumSampleSize; }
        public void setMinimumSampleSize(int minimumSampleSize) { this.minimumSampleSize = minimumSampleSize; }
        
        public int getMaxHistorySize() { return maxHistorySize; }
        public void setMaxHistorySize(int maxHistorySize) { this.maxHistorySize = maxHistorySize; }
    }

    public static class MetricObservation {
        private final double value;
        private final LocalDateTime timestamp;
        private final Map<String, Object> context;

        public MetricObservation(double value, LocalDateTime timestamp, Map<String, Object> context) {
            this.value = value;
            this.timestamp = timestamp;
            this.context = context;
        }

        public double getValue() { return value; }
        public LocalDateTime getTimestamp() { return timestamp; }
        public Map<String, Object> getContext() { return context; }
    }

    public static class AnomalyDetectionResult {
        private final boolean anomaly;
        private final double observedValue;
        private final String expectedRange;
        private final AnomalySeverity severity;
        private final double confidence;

        public AnomalyDetectionResult(boolean anomaly, double observedValue, String expectedRange, 
                                    AnomalySeverity severity, double confidence) {
            this.anomaly = anomaly;
            this.observedValue = observedValue;
            this.expectedRange = expectedRange;
            this.severity = severity;
            this.confidence = confidence;
        }

        public boolean isAnomaly() { return anomaly; }
        public double getObservedValue() { return observedValue; }
        public String getExpectedRange() { return expectedRange; }
        public AnomalySeverity getSeverity() { return severity; }
        public double getConfidence() { return confidence; }
    }

    public static class AnomalyStatistics {
        private int totalObservations;
        private int anomaliesDetected;
        private int falsePositives;
        private LocalDateTime lastAnomalyTime;

        public AnomalyStatistics() {
            this.totalObservations = 0;
            this.anomaliesDetected = 0;
            this.falsePositives = 0;
        }

        public void incrementTotalObservations() { totalObservations++; }
        public void incrementAnomaliesDetected() { anomaliesDetected++; }
        public void incrementFalsePositives() { falsePositives++; }

        public int getTotalObservations() { return totalObservations; }
        public int getAnomaliesDetected() { return anomaliesDetected; }
        public int getFalsePositives() { return falsePositives; }
        public LocalDateTime getLastAnomalyTime() { return lastAnomalyTime; }
        public void setLastAnomalyTime(LocalDateTime lastAnomalyTime) { this.lastAnomalyTime = lastAnomalyTime; }
        
        public double getFalsePositiveRate() {
            return anomaliesDetected > 0 ? (double) falsePositives / anomaliesDetected : 0.0;
        }
    }

    public static class AnomalySummary {
        private final String metricName;
        private final int totalObservations;
        private final int anomaliesDetected;
        private final int falsePositives;
        private final double falsePositiveRate;
        private final LocalDateTime lastAnomalyTime;
        private final ModelStatistics modelStatistics;

        public AnomalySummary(String metricName, int totalObservations, int anomaliesDetected, 
                            int falsePositives, double falsePositiveRate, LocalDateTime lastAnomalyTime,
                            ModelStatistics modelStatistics) {
            this.metricName = metricName;
            this.totalObservations = totalObservations;
            this.anomaliesDetected = anomaliesDetected;
            this.falsePositives = falsePositives;
            this.falsePositiveRate = falsePositiveRate;
            this.lastAnomalyTime = lastAnomalyTime;
            this.modelStatistics = modelStatistics;
        }

        // Getters
        public String getMetricName() { return metricName; }
        public int getTotalObservations() { return totalObservations; }
        public int getAnomaliesDetected() { return anomaliesDetected; }
        public int getFalsePositives() { return falsePositives; }
        public double getFalsePositiveRate() { return falsePositiveRate; }
        public LocalDateTime getLastAnomalyTime() { return lastAnomalyTime; }
        public ModelStatistics getModelStatistics() { return modelStatistics; }
    }

    public static class ModelStatistics {
        private final String metricName;
        private final int sampleCount;
        private final double mean;
        private final double standardDeviation;
        private final LocalDateTime lastUpdate;
        private final AnomalyDetectionType detectionType;

        public ModelStatistics(String metricName, int sampleCount, double mean, double standardDeviation,
                             LocalDateTime lastUpdate, AnomalyDetectionType detectionType) {
            this.metricName = metricName;
            this.sampleCount = sampleCount;
            this.mean = mean;
            this.standardDeviation = standardDeviation;
            this.lastUpdate = lastUpdate;
            this.detectionType = detectionType;
        }

        // Getters
        public String getMetricName() { return metricName; }
        public int getSampleCount() { return sampleCount; }
        public double getMean() { return mean; }
        public double getStandardDeviation() { return standardDeviation; }
        public LocalDateTime getLastUpdate() { return lastUpdate; }
        public AnomalyDetectionType getDetectionType() { return detectionType; }
    }

    // Enums
    public enum AnomalyDetectionType { STATISTICAL, THRESHOLD, SEASONAL }
    public enum AnomalySeverity { LOW, MEDIUM, HIGH, CRITICAL }
}