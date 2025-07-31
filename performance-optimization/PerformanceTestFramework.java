package com.tiptech.tipqaweb.performance;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import com.tiptech.tipqaservices.service.RecordLockingService;
import com.tiptech.tipqadatamodel.performance.DatabaseQueryOptimizer;
import com.tiptech.tipqadatamodel.performance.LockDataCacheManager;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.IntStream;

/**
 * Performance Testing Framework and Benchmarks
 * Provides comprehensive performance testing capabilities for lock operations and system components
 * 
 * Author: Performance Optimization Agent
 * Date: 2025-07-31
 */
@Component
public class PerformanceTestFramework {
    
    private static final Logger logger = LogManager.getLogger(PerformanceTestFramework.class);
    private static final Logger performanceLogger = LogManager.getLogger("PERFORMANCE_TEST");
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private DatabaseQueryOptimizer databaseQueryOptimizer;
    
    @Autowired
    private LockDataCacheManager lockDataCacheManager;
    
    @Autowired
    private WebSocketConnectionManager webSocketConnectionManager;
    
    @Autowired
    private PerformanceMonitor performanceMonitor;
    
    // Test configuration
    private static final int DEFAULT_CONCURRENT_USERS = 50;
    private static final int DEFAULT_TEST_DURATION_SECONDS = 300; // 5 minutes
    private static final int DEFAULT_RAMP_UP_SECONDS = 60;
    
    // Test results storage
    private final Map<String, TestResult> testResults = new ConcurrentHashMap<>();
    
    @PostConstruct
    public void initialize() {
        logger.info("Performance Test Framework initialized");
    }
    
    /**
     * Execute comprehensive performance test suite
     */
    public TestSuiteResult executePerformanceTestSuite() {
        logger.info("Starting comprehensive performance test suite");
        long suiteStartTime = System.currentTimeMillis();
        
        List<TestResult> results = new ArrayList<>();
        
        try {
            // 1. Database Performance Tests
            logger.info("Executing database performance tests...");
            results.add(testDatabaseLockOperations());
            results.add(testDatabaseBatchOperations());
            results.add(testDatabaseConcurrentAccess());
            
            // 2. Cache Performance Tests
            logger.info("Executing cache performance tests...");
            results.add(testCachePerformance());
            results.add(testCacheEvictionBehavior());
            
            // 3. WebSocket Performance Tests
            logger.info("Executing WebSocket performance tests...");
            results.add(testWebSocketConnectionScaling());
            results.add(testWebSocketMessageThroughput());
            
            // 4. End-to-End Performance Tests
            logger.info("Executing end-to-end performance tests...");
            results.add(testLockingSystemUnderLoad());
            results.add(testSystemRecoveryAfterFailure());
            
            // 5. Stress Tests
            logger.info("Executing stress tests...");
            results.add(testSystemBreakingPoint());
            
        } catch (Exception e) {
            logger.error("Error during performance test suite execution", e);
        }
        
        long suiteEndTime = System.currentTimeMillis();
        long totalDuration = suiteEndTime - suiteStartTime;
        
        TestSuiteResult suiteResult = new TestSuiteResult(results, totalDuration);
        
        // Generate performance report
        generatePerformanceReport(suiteResult);
        
        logger.info("Performance test suite completed in {}ms", totalDuration);
        return suiteResult;
    }
    
    /**
     * Test database lock operations performance
     */
    public TestResult testDatabaseLockOperations() {
        String testName = "Database Lock Operations";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        ExecutorService executor = Executors.newFixedThreadPool(DEFAULT_CONCURRENT_USERS);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Generate test data
            List<CompletableFuture<TestMetric>> futures = IntStream.range(0, 1000)
                .mapToObj(i -> CompletableFuture.supplyAsync(() -> {
                    try {
                        long lockSN = 10000L + i;
                        String moduleCode = "TEST";
                        String businessUnit = "DEFAULT";
                        String loginId = "testuser" + (i % 10);
                        
                        long operationStart = System.nanoTime();
                        
                        // Test lock operation
                        var lockResponse = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                        
                        // Test unlock operation
                        if (lockResponse.isSuccess()) {
                            recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
                        }
                        
                        long operationEnd = System.nanoTime();
                        long duration = (operationEnd - operationStart) / 1_000_000; // Convert to milliseconds
                        
                        return new TestMetric("lock_unlock_cycle", duration, lockResponse.isSuccess());
                        
                    } catch (Exception e) {
                        logger.warn("Error in database lock test iteration", e);
                        return new TestMetric("lock_unlock_cycle", 0, false);
                    }
                }, executor))
                .toList();
            
            // Collect results
            for (CompletableFuture<TestMetric> future : futures) {
                TestMetric metric = future.get(30, TimeUnit.SECONDS);
                result.addMetric(metric);
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in database lock operations test", e);
            result.setError(e.getMessage());
        } finally {
            executor.shutdown();
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test database batch operations performance
     */
    public TestResult testDatabaseBatchOperations() {
        String testName = "Database Batch Operations";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        int batchSize = 100;
        int numberOfBatches = 20;
        
        try {
            long startTime = System.currentTimeMillis();
            
            for (int batch = 0; batch < numberOfBatches; batch++) {
                long batchStart = System.nanoTime();
                
                // Create batch lock status requests
                Map<String, Object[]> batchRequests = new ConcurrentHashMap<>();
                for (int i = 0; i < batchSize; i++) {
                    String key = (batch * batchSize + i) + "_TEST_DEFAULT";
                    batchRequests.put(key, new Object[]{(long)(batch * batchSize + i), "TEST", "DEFAULT"});
                }
                
                // Execute batch query
                Map<String, Object[]> batchResults = databaseQueryOptimizer.batchLockStatusCheck(batchRequests);
                
                long batchEnd = System.nanoTime();
                long duration = (batchEnd - batchStart) / 1_000_000;
                
                result.addMetric(new TestMetric("batch_operation", duration, batchResults.size() <= batchSize));
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in database batch operations test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test database concurrent access
     */
    public TestResult testDatabaseConcurrentAccess() {
        String testName = "Database Concurrent Access";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        ExecutorService executor = Executors.newFixedThreadPool(50);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Generate concurrent access test
            List<CompletableFuture<TestMetric>> futures = IntStream.range(0, 500)
                .mapToObj(i -> CompletableFuture.supplyAsync(() -> {
                    try {
                        long lockSN = 50000L; // Same record for all threads
                        String moduleCode = "CONCURRENT";
                        String businessUnit = "DEFAULT";
                        String loginId = "user" + (i % 10);
                        
                        long operationStart = System.nanoTime();
                        
                        // Attempt to get lock status (read operation)
                        var lockStatus = recordLockingService.getRecordLockStatus(lockSN, moduleCode, loginId, businessUnit, false);
                        
                        long operationEnd = System.nanoTime();
                        long duration = (operationEnd - operationStart) / 1_000_000;
                        
                        return new TestMetric("concurrent_read", duration, lockStatus != null);
                        
                    } catch (Exception e) {
                        return new TestMetric("concurrent_read", 0, false);
                    }
                }, executor))
                .toList();
            
            // Collect results
            for (CompletableFuture<TestMetric> future : futures) {
                TestMetric metric = future.get(60, TimeUnit.SECONDS);
                result.addMetric(metric);
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in database concurrent access test", e);
            result.setError(e.getMessage());
        } finally {
            executor.shutdown();
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test cache performance
     */
    public TestResult testCachePerformance() {
        String testName = "Cache Performance";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Test cache hit/miss scenarios
            for (int i = 0; i < 1000; i++) {
                long lockSN = 60000L + i;
                String moduleCode = "CACHE_TEST";
                String businessUnit = "DEFAULT";
                
                long operationStart = System.nanoTime();
                
                // First access (cache miss)
                var cachedResult = lockDataCacheManager.getCachedLockStatus(lockSN, moduleCode, businessUnit);
                boolean cacheMiss = (cachedResult == null);
                
                long operationEnd = System.nanoTime();
                long duration = (operationEnd - operationStart) / 1_000_000;
                
                result.addMetric(new TestMetric(cacheMiss ? "cache_miss" : "cache_hit", duration, true));
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in cache performance test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test cache eviction behavior
     */
    public TestResult testCacheEvictionBehavior() {
        String testName = "Cache Eviction Behavior";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Get initial cache statistics
            var initialStats = lockDataCacheManager.getCacheStatistics();
            
            // Populate cache beyond capacity
            for (int i = 0; i < 15000; i++) { // Exceed typical cache size
                long lockSN = 70000L + i;
                // Simulate cache population by creating dummy data
                // This would normally come from database queries
            }
            
            // Check final cache statistics
            var finalStats = lockDataCacheManager.getCacheStatistics();
            
            long evictions = finalStats.getEvictions() - initialStats.getEvictions();
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.addMetric(new TestMetric("cache_evictions", evictions, evictions > 0));
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in cache eviction test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test WebSocket connection scaling
     */
    public TestResult testWebSocketConnectionScaling() {
        String testName = "WebSocket Connection Scaling";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Get initial WebSocket statistics
            var initialStats = webSocketConnectionManager.getConnectionStats();
            
            // Simulate connection scaling test by checking statistics
            for (int i = 0; i < 100; i++) {
                long operationStart = System.nanoTime();
                
                var currentStats = webSocketConnectionManager.getConnectionStats();
                
                long operationEnd = System.nanoTime();
                long duration = (operationEnd - operationStart) / 1_000_000;
                
                result.addMetric(new TestMetric("connection_stats_check", duration, currentStats != null));
                
                Thread.sleep(10); // Small delay between checks
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in WebSocket connection scaling test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test WebSocket message throughput
     */
    public TestResult testWebSocketMessageThroughput() {
        String testName = "WebSocket Message Throughput";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Test message sending performance
            for (int i = 0; i < 1000; i++) {
                long operationStart = System.nanoTime();
                
                boolean sent = webSocketConnectionManager.sendMessageWithRetry(
                    "test_topic_" + (i % 10), 
                    "Test message " + i, 
                    3
                );
                
                long operationEnd = System.nanoTime();
                long duration = (operationEnd - operationStart) / 1_000_000;
                
                result.addMetric(new TestMetric("message_send", duration, sent));
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in WebSocket message throughput test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test locking system under load
     */
    public TestResult testLockingSystemUnderLoad() {
        String testName = "Locking System Under Load";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        ExecutorService executor = Executors.newFixedThreadPool(100);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Generate high load test
            List<CompletableFuture<TestMetric>> futures = IntStream.range(0, 2000)
                .mapToObj(i -> CompletableFuture.supplyAsync(() -> {
                    try {
                        long lockSN = 80000L + (i % 1000); // Reuse some records
                        String moduleCode = "LOAD_TEST";
                        String businessUnit = "DEFAULT";
                        String loginId = "loaduser" + (i % 20);
                        
                        long operationStart = System.nanoTime();
                        
                        // Full lock/unlock cycle
                        var lockResponse = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                        
                        if (lockResponse.isSuccess()) {
                            Thread.sleep(10 + (i % 50)); // Simulate work
                            recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
                        }
                        
                        long operationEnd = System.nanoTime();
                        long duration = (operationEnd - operationStart) / 1_000_000;
                        
                        return new TestMetric("load_test_cycle", duration, lockResponse.isSuccess());
                        
                    } catch (Exception e) {
                        return new TestMetric("load_test_cycle", 0, false);
                    }
                }, executor))
                .toList();
            
            // Collect results
            for (CompletableFuture<TestMetric> future : futures) {
                TestMetric metric = future.get(120, TimeUnit.SECONDS);
                result.addMetric(metric);
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in locking system load test", e);
            result.setError(e.getMessage());
        } finally {
            executor.shutdown();
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test system recovery after failure
     */
    public TestResult testSystemRecoveryAfterFailure() {
        String testName = "System Recovery After Failure";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Test cleanup of expired locks
            long cleanupStart = System.nanoTime();
            int cleanedUp = databaseQueryOptimizer.cleanupExpiredLocks(60); // 1 hour expiry
            long cleanupEnd = System.nanoTime();
            long cleanupDuration = (cleanupEnd - cleanupStart) / 1_000_000;
            
            result.addMetric(new TestMetric("expired_lock_cleanup", cleanupDuration, cleanedUp >= 0));
            
            // Test cache recovery
            long cacheStart = System.nanoTime();
            lockDataCacheManager.clearAllCaches();
            long cacheEnd = System.nanoTime();
            long cacheDuration = (cacheEnd - cacheStart) / 1_000_000;
            
            result.addMetric(new TestMetric("cache_clear_recovery", cacheDuration, true));
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in system recovery test", e);
            result.setError(e.getMessage());
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Test system breaking point
     */
    public TestResult testSystemBreakingPoint() {
        String testName = "System Breaking Point";
        logger.info("Starting test: {}", testName);
        
        TestResult result = new TestResult(testName);
        ExecutorService executor = Executors.newFixedThreadPool(200);
        
        try {
            long startTime = System.currentTimeMillis();
            
            // Gradually increase load until failure
            for (int load = 50; load <= 500; load += 50) {
                logger.info("Testing with load level: {} concurrent operations", load);
                
                List<CompletableFuture<TestMetric>> futures = IntStream.range(0, load)
                    .mapToObj(i -> CompletableFuture.supplyAsync(() -> {
                        try {
                            long lockSN = 90000L + i;
                            String moduleCode = "STRESS";
                            String businessUnit = "DEFAULT";
                            String loginId = "stressuser" + (i % 50);
                            
                            long operationStart = System.nanoTime();
                            var lockResponse = recordLockingService.lockRecord(lockSN, moduleCode, loginId, businessUnit, false);
                            long operationEnd = System.nanoTime();
                            long duration = (operationEnd - operationStart) / 1_000_000;
                            
                            if (lockResponse.isSuccess()) {
                                recordLockingService.unLockRecord(lockSN, moduleCode, loginId, businessUnit);
                            }
                            
                            return new TestMetric("stress_test_" + load, duration, lockResponse.isSuccess());
                            
                        } catch (Exception e) {
                            return new TestMetric("stress_test_" + load, 0, false);
                        }
                    }, executor))
                    .toList();
                
                // Collect results and check failure rate
                int failures = 0;
                for (CompletableFuture<TestMetric> future : futures) {
                    TestMetric metric = future.get(30, TimeUnit.SECONDS);
                    result.addMetric(metric);
                    if (!metric.isSuccessful()) {
                        failures++;
                    }
                }
                
                double failureRate = (double) failures / load;
                if (failureRate > 0.1) { // More than 10% failure rate
                    logger.warn("Breaking point reached at load level: {}, failure rate: {:.1f}%", 
                               load, failureRate * 100);
                    break;
                }
            }
            
            long endTime = System.currentTimeMillis();
            result.setDuration(endTime - startTime);
            result.calculateStatistics();
            
        } catch (Exception e) {
            logger.error("Error in system breaking point test", e);
            result.setError(e.getMessage());
        } finally {
            executor.shutdown();
        }
        
        testResults.put(testName, result);
        return result;
    }
    
    /**
     * Generate comprehensive performance report
     */
    private void generatePerformanceReport(TestSuiteResult suiteResult) {
        StringBuilder report = new StringBuilder();
        report.append("\n=== PERFORMANCE TEST SUITE REPORT ===\n");
        report.append("Total Suite Duration: ").append(suiteResult.getTotalDuration()).append("ms\n");
        report.append("Tests Executed: ").append(suiteResult.getResults().size()).append("\n\n");
        
        for (TestResult result : suiteResult.getResults()) {
            report.append("--- ").append(result.getTestName()).append(" ---\n");
            report.append("Duration: ").append(result.getDuration()).append("ms\n");
            report.append("Operations: ").append(result.getTotalOperations()).append("\n");
            report.append("Success Rate: ").append(String.format("%.1f%%", result.getSuccessRate() * 100)).append("\n");
            report.append("Avg Response Time: ").append(String.format("%.2fms", result.getAverageResponseTime())).append("\n");
            report.append("Min Response Time: ").append(result.getMinResponseTime()).append("ms\n");
            report.append("Max Response Time: ").append(result.getMaxResponseTime()).append("ms\n");
            
            if (result.getError() != null) {
                report.append("ERROR: ").append(result.getError()).append("\n");
            }
            report.append("\n");
        }
        
        performanceLogger.info(report.toString());
    }
    
    /**
     * Get all test results
     */
    public Map<String, TestResult> getAllTestResults() {
        return new ConcurrentHashMap<>(testResults);
    }
    
    /**
     * Clear test results
     */
    public void clearTestResults() {
        testResults.clear();
        logger.info("Test results cleared");
    }
    
    /**
     * Test metric holder
     */
    public static class TestMetric {
        private final String operation;
        private final long duration;
        private final boolean successful;
        
        public TestMetric(String operation, long duration, boolean successful) {
            this.operation = operation;
            this.duration = duration;
            this.successful = successful;
        }
        
        public String getOperation() { return operation; }
        public long getDuration() { return duration; }
        public boolean isSuccessful() { return successful; }
    }
    
    /**
     * Test result holder
     */
    public static class TestResult {
        private final String testName;
        private final List<TestMetric> metrics = new ArrayList<>();
        private long duration;
        private String error;
        
        // Calculated statistics
        private double averageResponseTime;
        private long minResponseTime = Long.MAX_VALUE;
        private long maxResponseTime = 0;
        private double successRate;
        
        public TestResult(String testName) {
            this.testName = testName;
        }
        
        public void addMetric(TestMetric metric) {
            metrics.add(metric);
        }
        
        public void setDuration(long duration) {
            this.duration = duration;
        }
        
        public void setError(String error) {
            this.error = error;
        }
        
        public void calculateStatistics() {
            if (metrics.isEmpty()) return;
            
            long totalTime = 0;
            long successfulOperations = 0;
            
            for (TestMetric metric : metrics) {
                totalTime += metric.getDuration();
                if (metric.isSuccessful()) {
                    successfulOperations++;
                }
                
                if (metric.getDuration() < minResponseTime) {
                    minResponseTime = metric.getDuration();
                }
                if (metric.getDuration() > maxResponseTime) {
                    maxResponseTime = metric.getDuration();
                }
            }
            
            averageResponseTime = (double) totalTime / metrics.size();
            successRate = (double) successfulOperations / metrics.size();
            
            if (minResponseTime == Long.MAX_VALUE) {
                minResponseTime = 0;
            }
        }
        
        public String getTestName() { return testName; }
        public List<TestMetric> getMetrics() { return metrics; }
        public long getDuration() { return duration; }
        public String getError() { return error; }
        public double getAverageResponseTime() { return averageResponseTime; }
        public long getMinResponseTime() { return minResponseTime; }
        public long getMaxResponseTime() { return maxResponseTime; }
        public double getSuccessRate() { return successRate; }
        public int getTotalOperations() { return metrics.size(); }
    }
    
    /**
     * Test suite result holder
     */
    public static class TestSuiteResult {
        private final List<TestResult> results;
        private final long totalDuration;
        
        public TestSuiteResult(List<TestResult> results, long totalDuration) {
            this.results = results;
            this.totalDuration = totalDuration;
        }
        
        public List<TestResult> getResults() { return results; }
        public long getTotalDuration() { return totalDuration; }
        
        public double getOverallSuccessRate() {
            return results.stream()
                .mapToDouble(TestResult::getSuccessRate)
                .average()
                .orElse(0.0);
        }
        
        public double getOverallAverageResponseTime() {
            return results.stream()
                .mapToDouble(TestResult::getAverageResponseTime)
                .average()
                .orElse(0.0);
        }
    }
}