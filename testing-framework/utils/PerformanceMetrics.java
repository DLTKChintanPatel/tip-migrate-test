package com.tiptech.integrationtest.utils;

import org.springframework.stereotype.Component;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.Collections;
import java.time.Instant;
import java.time.Duration;

/**
 * Performance metrics collection and analysis for integration tests
 * Tracks response times, throughput, error rates, and system resource usage
 */
@Component
public class PerformanceMetrics {

    private final AtomicLong totalRequests = new AtomicLong(0);
    private final AtomicLong successfulRequests = new AtomicLong(0);
    private final AtomicLong failedRequests = new AtomicLong(0);
    private final AtomicLong totalResponseTime = new AtomicLong(0);
    
    private final ConcurrentHashMap<String, OperationMetrics> operationMetrics = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, List<Long>> responseTimes = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, AtomicInteger> errorCounts = new ConcurrentHashMap<>();
    
    private volatile Instant testStartTime;
    private volatile Instant testEndTime;

    /**
     * Start metrics collection
     */
    public void startCollection() {
        testStartTime = Instant.now();
        reset();
    }

    /**
     * Stop metrics collection
     */
    public void stopCollection() {
        testEndTime = Instant.now();
    }

    /**
     * Reset all metrics
     */
    public void reset() {
        totalRequests.set(0);
        successfulRequests.set(0);
        failedRequests.set(0);
        totalResponseTime.set(0);
        operationMetrics.clear();
        responseTimes.clear();
        errorCounts.clear();
    }

    /**
     * Record operation metrics
     */
    public void recordOperation(String operationType, long responseTimeMs, boolean success) {
        totalRequests.incrementAndGet();
        totalResponseTime.addAndGet(responseTimeMs);
        
        if (success) {
            successfulRequests.incrementAndGet();
        } else {
            failedRequests.incrementAndGet();
        }
        
        // Record operation-specific metrics
        operationMetrics.computeIfAbsent(operationType, k -> new OperationMetrics()).recordOperation(responseTimeMs, success);
        
        // Record response time for percentile calculations
        responseTimes.computeIfAbsent(operationType, k -> Collections.synchronizedList(new ArrayList<>())).add(responseTimeMs);
    }

    /**
     * Record error by type
     */
    public void recordError(String errorType) {
        errorCounts.computeIfAbsent(errorType, k -> new AtomicInteger(0)).incrementAndGet();
    }

    /**
     * Get overall performance summary
     */
    public PerformanceSummary getPerformanceSummary() {
        long totalReqs = totalRequests.get();
        long successReqs = successfulRequests.get();
        long failedReqs = failedRequests.get();
        long totalRespTime = totalResponseTime.get();
        
        double successRate = totalReqs > 0 ? (double) successReqs / totalReqs : 0.0;
        double averageResponseTime = totalReqs > 0 ? (double) totalRespTime / totalReqs : 0.0;
        
        Duration testDuration = testStartTime != null && testEndTime != null 
            ? Duration.between(testStartTime, testEndTime)
            : Duration.ZERO;
        
        double throughputRPS = testDuration.getSeconds() > 0 
            ? (double) totalReqs / testDuration.getSeconds() 
            : 0.0;

        return new PerformanceSummary(
            totalReqs, successReqs, failedReqs, successRate,
            averageResponseTime, throughputRPS, testDuration,
            new HashMap<>(operationMetrics), new HashMap<>(errorCounts)
        );
    }

    /**
     * Get operation-specific metrics
     */
    public OperationMetrics getOperationMetrics(String operationType) {
        return operationMetrics.get(operationType);
    }

    /**
     * Calculate response time percentiles
     */
    public ResponseTimePercentiles calculatePercentiles(String operationType) {
        List<Long> times = responseTimes.get(operationType);
        if (times == null || times.isEmpty()) {
            return new ResponseTimePercentiles(0, 0, 0, 0, 0, 0);
        }
        
        List<Long> sortedTimes = new ArrayList<>(times);
        Collections.sort(sortedTimes);
        
        int size = sortedTimes.size();
        long min = sortedTimes.get(0);
        long max = sortedTimes.get(size - 1);
        long p50 = sortedTimes.get((int) (size * 0.5));
        long p90 = sortedTimes.get((int) (size * 0.9));
        long p95 = sortedTimes.get((int) (size * 0.95));
        long p99 = sortedTimes.get((int) (size * 0.99));
        
        return new ResponseTimePercentiles(min, max, p50, p90, p95, p99);
    }

    /**
     * Get current throughput (requests per second)
     */
    public double getCurrentThroughput() {
        if (testStartTime == null) return 0.0;
        
        Duration elapsed = Duration.between(testStartTime, 
            testEndTime != null ? testEndTime : Instant.now());
        
        return elapsed.getSeconds() > 0 ? (double) totalRequests.get() / elapsed.getSeconds() : 0.0;
    }

    /**
     * Get current error rate
     */
    public double getCurrentErrorRate() {
        long total = totalRequests.get();
        return total > 0 ? (double) failedRequests.get() / total : 0.0;
    }

    /**
     * Check if performance thresholds are met
     */
    public ThresholdCheck checkThresholds(PerformanceThresholds thresholds) {
        PerformanceSummary summary = getPerformanceSummary();
        List<String> violations = new ArrayList<>();
        
        if (summary.getSuccessRate() < thresholds.getMinSuccessRate()) {
            violations.add(String.format("Success rate %.2f%% below threshold %.2f%%", 
                summary.getSuccessRate() * 100, thresholds.getMinSuccessRate() * 100));
        }
        
        if (summary.getAverageResponseTime() > thresholds.getMaxAverageResponseTime()) {
            violations.add(String.format("Average response time %.2fms above threshold %.2fms", 
                summary.getAverageResponseTime(), thresholds.getMaxAverageResponseTime()));
        }
        
        if (summary.getThroughputRPS() < thresholds.getMinThroughputRPS()) {
            violations.add(String.format("Throughput %.2f RPS below threshold %.2f RPS", 
                summary.getThroughputRPS(), thresholds.getMinThroughputRPS()));
        }
        
        // Check percentile thresholds
        for (String operationType : responseTimes.keySet()) {
            ResponseTimePercentiles percentiles = calculatePercentiles(operationType);
            if (percentiles.getP95() > thresholds.getMaxP95ResponseTime()) {
                violations.add(String.format("%s P95 response time %dms above threshold %dms", 
                    operationType, percentiles.getP95(), thresholds.getMaxP95ResponseTime()));
            }
        }
        
        return new ThresholdCheck(violations.isEmpty(), violations);
    }

    /**
     * Get detailed metrics report
     */
    public String generateMetricsReport() {
        PerformanceSummary summary = getPerformanceSummary();
        StringBuilder report = new StringBuilder();
        
        report.append("\n=== PERFORMANCE METRICS REPORT ===\n");
        report.append(String.format("Test Duration: %d seconds\n", summary.getTestDuration().getSeconds()));
        report.append(String.format("Total Requests: %d\n", summary.getTotalRequests()));
        report.append(String.format("Successful Requests: %d\n", summary.getSuccessfulRequests()));
        report.append(String.format("Failed Requests: %d\n", summary.getFailedRequests()));
        report.append(String.format("Success Rate: %.2f%%\n", summary.getSuccessRate() * 100));
        report.append(String.format("Average Response Time: %.2f ms\n", summary.getAverageResponseTime()));
        report.append(String.format("Throughput: %.2f RPS\n", summary.getThroughputRPS()));
        
        report.append("\n=== OPERATION BREAKDOWN ===\n");
        for (Map.Entry<String, OperationMetrics> entry : operationMetrics.entrySet()) {
            String opType = entry.getKey();
            OperationMetrics metrics = entry.getValue();
            ResponseTimePercentiles percentiles = calculatePercentiles(opType);
            
            report.append(String.format("\n%s:\n", opType));
            report.append(String.format("  Requests: %d\n", metrics.getRequestCount()));
            report.append(String.format("  Success Rate: %.2f%%\n", metrics.getSuccessRate() * 100));
            report.append(String.format("  Avg Response Time: %.2f ms\n", metrics.getAverageResponseTime()));
            report.append(String.format("  Min/Max: %d/%d ms\n", percentiles.getMin(), percentiles.getMax()));
            report.append(String.format("  P50/P90/P95/P99: %d/%d/%d/%d ms\n", 
                percentiles.getP50(), percentiles.getP90(), percentiles.getP95(), percentiles.getP99()));
        }
        
        if (!errorCounts.isEmpty()) {
            report.append("\n=== ERROR BREAKDOWN ===\n");
            for (Map.Entry<String, AtomicInteger> entry : errorCounts.entrySet()) {
                report.append(String.format("%s: %d\n", entry.getKey(), entry.getValue().get()));
            }
        }
        
        return report.toString();
    }

    // Inner classes for metrics data structures
    public static class OperationMetrics {
        private final AtomicLong requestCount = new AtomicLong(0);
        private final AtomicLong successCount = new AtomicLong(0);
        private final AtomicLong totalResponseTime = new AtomicLong(0);
        private final AtomicLong minResponseTime = new AtomicLong(Long.MAX_VALUE);
        private final AtomicLong maxResponseTime = new AtomicLong(0);
        
        public void recordOperation(long responseTime, boolean success) {
            requestCount.incrementAndGet();
            totalResponseTime.addAndGet(responseTime);
            
            if (success) {
                successCount.incrementAndGet();
            }
            
            // Update min/max
            long currentMin = minResponseTime.get();
            while (responseTime < currentMin && !minResponseTime.compareAndSet(currentMin, responseTime)) {
                currentMin = minResponseTime.get();
            }
            
            long currentMax = maxResponseTime.get();
            while (responseTime > currentMax && !maxResponseTime.compareAndSet(currentMax, responseTime)) {
                currentMax = maxResponseTime.get();
            }
        }
        
        public long getRequestCount() { return requestCount.get(); }
        public double getSuccessRate() { 
            long requests = requestCount.get();
            return requests > 0 ? (double) successCount.get() / requests : 0.0;
        }
        public double getAverageResponseTime() { 
            long requests = requestCount.get();
            return requests > 0 ? (double) totalResponseTime.get() / requests : 0.0;
        }
        public long getMinResponseTime() { 
            long min = minResponseTime.get();
            return min == Long.MAX_VALUE ? 0 : min;
        }
        public long getMaxResponseTime() { return maxResponseTime.get(); }
    }

    public static class PerformanceSummary {
        private final long totalRequests;
        private final long successfulRequests;
        private final long failedRequests;
        private final double successRate;
        private final double averageResponseTime;
        private final double throughputRPS;
        private final Duration testDuration;
        private final Map<String, OperationMetrics> operationMetrics;
        private final Map<String, AtomicInteger> errorCounts;
        
        public PerformanceSummary(long totalRequests, long successfulRequests, long failedRequests,
                                double successRate, double averageResponseTime, double throughputRPS,
                                Duration testDuration, Map<String, OperationMetrics> operationMetrics,
                                Map<String, AtomicInteger> errorCounts) {
            this.totalRequests = totalRequests;
            this.successfulRequests = successfulRequests;
            this.failedRequests = failedRequests;
            this.successRate = successRate;
            this.averageResponseTime = averageResponseTime;
            this.throughputRPS = throughputRPS;
            this.testDuration = testDuration;
            this.operationMetrics = operationMetrics;
            this.errorCounts = errorCounts;
        }
        
        // Getters
        public long getTotalRequests() { return totalRequests; }
        public long getSuccessfulRequests() { return successfulRequests; }
        public long getFailedRequests() { return failedRequests; }
        public double getSuccessRate() { return successRate; }
        public double getAverageResponseTime() { return averageResponseTime; }
        public double getThroughputRPS() { return throughputRPS; }
        public Duration getTestDuration() { return testDuration; }
        public Map<String, OperationMetrics> getOperationMetrics() { return operationMetrics; }
        public Map<String, AtomicInteger> getErrorCounts() { return errorCounts; }
    }

    public static class ResponseTimePercentiles {
        private final long min, max, p50, p90, p95, p99;
        
        public ResponseTimePercentiles(long min, long max, long p50, long p90, long p95, long p99) {
            this.min = min;
            this.max = max;
            this.p50 = p50;
            this.p90 = p90;
            this.p95 = p95;
            this.p99 = p99;
        }
        
        public long getMin() { return min; }
        public long getMax() { return max; }
        public long getP50() { return p50; }
        public long getP90() { return p90; }
        public long getP95() { return p95; }
        public long getP99() { return p99; }
    }

    public static class PerformanceThresholds {
        private final double minSuccessRate;
        private final double maxAverageResponseTime;
        private final double minThroughputRPS;
        private final long maxP95ResponseTime;
        
        public PerformanceThresholds(double minSuccessRate, double maxAverageResponseTime, 
                                   double minThroughputRPS, long maxP95ResponseTime) {
            this.minSuccessRate = minSuccessRate;
            this.maxAverageResponseTime = maxAverageResponseTime;
            this.minThroughputRPS = minThroughputRPS;
            this.maxP95ResponseTime = maxP95ResponseTime;
        }
        
        public double getMinSuccessRate() { return minSuccessRate; }
        public double getMaxAverageResponseTime() { return maxAverageResponseTime; }
        public double getMinThroughputRPS() { return minThroughputRPS; }
        public long getMaxP95ResponseTime() { return maxP95ResponseTime; }
    }

    public static class ThresholdCheck {
        private final boolean passed;
        private final List<String> violations;
        
        public ThresholdCheck(boolean passed, List<String> violations) {
            this.passed = passed;
            this.violations = violations;
        }
        
        public boolean isPassed() { return passed; }
        public List<String> getViolations() { return violations; }
    }
}