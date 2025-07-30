/**
 * Load Testing Scenarios for Concurrent User Access
 * Comprehensive load testing for record lock performance under high concurrency
 */
package com.tiptech.tipqaweb.performance.testing;

import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.List;
import java.util.ArrayList;
import java.util.Random;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LoadTestingScenarios {
    
    private static final Logger logger = LoggerFactory.getLogger(LoadTestingScenarios.class);
    
    private final ExecutorService testExecutor = Executors.newCachedThreadPool();
    private final Random random = new Random();
    
    /**
     * Scenario 1: Concurrent Lock Acquisition Test
     * Tests system behavior when multiple users try to acquire locks simultaneously
     */
    public LoadTestResult runConcurrentLockAcquisitionTest(int concurrentUsers, int testDurationMinutes) {
        logger.info("Starting concurrent lock acquisition test with {} users for {} minutes", 
            concurrentUsers, testDurationMinutes);
        
        LoadTestResult result = new LoadTestResult("Concurrent Lock Acquisition");
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(concurrentUsers);
        
        AtomicInteger successfulAcquisitions = new AtomicInteger(0);
        AtomicInteger failedAcquisitions = new AtomicInteger(0);
        AtomicLong totalResponseTime = new AtomicLong(0);
        
        Map<String, AtomicInteger> lockContentionMap = new ConcurrentHashMap<>();
        
        // Create test users
        for (int i = 0; i < concurrentUsers; i++) {
            final int userId = i;
            testExecutor.submit(() -> {
                try {
                    startLatch.await(); // Wait for all threads to be ready
                    
                    long endTime = System.currentTimeMillis() + (testDurationMinutes * 60 * 1000);
                    
                    while (System.currentTimeMillis() < endTime) {
                        // Generate random record to lock
                        String moduleName = "NC"; // NonConformance module
                        long recordId = random.nextInt(1000) + 1;
                        String businessUnit = "BU" + (random.nextInt(5) + 1);
                        
                        long startTime = System.currentTimeMillis();
                        
                        try {
                            boolean acquired = simulateLockAcquisition(moduleName, recordId, businessUnit, userId);
                            
                            long responseTime = System.currentTimeMillis() - startTime;
                            totalResponseTime.addAndGet(responseTime);
                            
                            if (acquired) {
                                successfulAcquisitions.incrementAndGet();
                                
                                // Hold lock for random duration (1-5 seconds)
                                Thread.sleep(random.nextInt(4000) + 1000);
                                
                                // Release lock
                                simulateLockRelease(moduleName, recordId, businessUnit, userId);
                            } else {
                                failedAcquisitions.incrementAndGet();
                                
                                // Track contention
                                String lockKey = moduleName + "_" + recordId + "_" + businessUnit;
                                lockContentionMap.computeIfAbsent(lockKey, k -> new AtomicInteger(0)).incrementAndGet();
                            }
                            
                        } catch (Exception e) {
                            failedAcquisitions.incrementAndGet();
                        }
                        
                        // Wait before next attempt
                        Thread.sleep(random.nextInt(1000) + 500);
                    }
                    
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                } finally {
                    completionLatch.countDown();
                }
            });
        }
        
        long testStartTime = System.currentTimeMillis();
        startLatch.countDown(); // Start all threads
        
        try {
            completionLatch.await(); // Wait for all threads to complete
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        
        long testDuration = System.currentTimeMillis() - testStartTime;
        
        // Calculate results
        int totalAttempts = successfulAcquisitions.get() + failedAcquisitions.get();
        double successRate = totalAttempts > 0 ? (double) successfulAcquisitions.get() / totalAttempts : 0;
        double avgResponseTime = totalAttempts > 0 ? (double) totalResponseTime.get() / totalAttempts : 0;
        double contentionRate = totalAttempts > 0 ? (double) failedAcquisitions.get() / totalAttempts : 0;
        
        result.setTotalOperations(totalAttempts);
        result.setSuccessfulOperations(successfulAcquisitions.get());
        result.setFailedOperations(failedAcquisitions.get());
        result.setSuccessRate(successRate);
        result.setAverageResponseTime(avgResponseTime);
        result.setContentionRate(contentionRate);
        result.setTestDuration(testDuration);
        result.setConcurrentUsers(concurrentUsers);
        
        logger.info("Concurrent lock acquisition test completed: Success Rate: {:.2f}%, Avg Response Time: {:.0f}ms, Contention Rate: {:.2f}%", 
            successRate * 100, avgResponseTime, contentionRate * 100);
        
        return result;
    }
    
    /**
     * Scenario 2: High-Frequency Lock Operations Test
     * Tests system performance under high-frequency lock operations
     */
    public LoadTestResult runHighFrequencyOperationsTest(int operationsPerSecond, int testDurationMinutes) {
        logger.info("Starting high-frequency operations test: {} ops/sec for {} minutes", 
            operationsPerSecond, testDurationMinutes);
        
        LoadTestResult result = new LoadTestResult("High-Frequency Operations");
        
        AtomicInteger completedOperations = new AtomicInteger(0);
        AtomicLong totalResponseTime = new AtomicLong(0);
        AtomicInteger errors = new AtomicInteger(0);
        
        long testEndTime = System.currentTimeMillis() + (testDurationMinutes * 60 * 1000);
        long intervalMs = 1000 / operationsPerSecond; // Time between operations
        
        CompletableFuture<Void> testFuture = CompletableFuture.runAsync(() -> {
            while (System.currentTimeMillis() < testEndTime) {
                long operationStart = System.currentTimeMillis();
                
                try {
                    // Generate random operation
                    String moduleName = getRandomModule();
                    long recordId = random.nextInt(500) + 1;
                    String businessUnit = "BU" + (random.nextInt(3) + 1);
                    
                    // Perform operation
                    boolean success = performRandomLockOperation(moduleName, recordId, businessUnit);
                    
                    long responseTime = System.currentTimeMillis() - operationStart;
                    totalResponseTime.addAndGet(responseTime);
                    completedOperations.incrementAndGet();
                    
                    if (!success) {
                        errors.incrementAndGet();
                    }
                    
                } catch (Exception e) {
                    errors.incrementAndGet();
                }
                
                // Maintain target frequency
                long elapsed = System.currentTimeMillis() - operationStart;
                if (elapsed < intervalMs) {
                    try {
                        Thread.sleep(intervalMs - elapsed);
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                        break;
                    }
                }
            }
        }, testExecutor);
        
        testFuture.join(); // Wait for completion
        
        // Calculate results
        int totalOps = completedOperations.get();
        double successRate = totalOps > 0 ? (double) (totalOps - errors.get()) / totalOps : 0;
        double avgResponseTime = totalOps > 0 ? (double) totalResponseTime.get() / totalOps : 0;
        double actualThroughput = (double) totalOps / (testDurationMinutes * 60);
        
        result.setTotalOperations(totalOps);
        result.setSuccessfulOperations(totalOps - errors.get());
        result.setFailedOperations(errors.get());
        result.setSuccessRate(successRate);
        result.setAverageResponseTime(avgResponseTime);
        result.setThroughput(actualThroughput);
        
        logger.info("High-frequency operations test completed: {} ops, {:.2f} ops/sec, {:.0f}ms avg response", 
            totalOps, actualThroughput, avgResponseTime);
        
        return result;
    }
    
    /**
     * Scenario 3: Lock Timeout and Recovery Test
     * Tests system behavior with lock timeouts and recovery scenarios
     */
    public LoadTestResult runLockTimeoutRecoveryTest(int concurrentUsers, int timeoutSeconds) {
        logger.info("Starting lock timeout recovery test with {} users, {}s timeout", 
            concurrentUsers, timeoutSeconds);
        
        LoadTestResult result = new LoadTestResult("Lock Timeout Recovery");
        
        CountDownLatch completionLatch = new CountDownLatch(concurrentUsers);
        AtomicInteger timedOutLocks = new AtomicInteger(0);
        AtomicInteger recoveredLocks = new AtomicInteger(0);
        AtomicInteger errors = new AtomicInteger(0);
        
        // Create users that will hold locks longer than timeout
        for (int i = 0; i < concurrentUsers; i++) {
            final int userId = i;
            testExecutor.submit(() -> {
                try {
                    String moduleName = "NC";
                    long recordId = userId + 1; // Each user gets unique record
                    String businessUnit = "BU1";
                    
                    // Acquire lock
                    boolean acquired = simulateLockAcquisition(moduleName, recordId, businessUnit, userId);
                    
                    if (acquired) {
                        // Hold lock longer than timeout
                        Thread.sleep((timeoutSeconds + 5) * 1000);
                        
                        // Try to use expired lock (should fail)
                        boolean stillValid = checkLockValidity(moduleName, recordId, businessUnit, userId);
                        
                        if (!stillValid) {
                            timedOutLocks.incrementAndGet();
                            
                            // Try to reacquire
                            boolean reacquired = simulateLockAcquisition(moduleName, recordId, businessUnit, userId);
                            if (reacquired) {
                                recoveredLocks.incrementAndGet();
                                simulateLockRelease(moduleName, recordId, businessUnit, userId);
                            }
                        }
                    }
                    
                } catch (Exception e) {
                    errors.incrementAndGet();
                } finally {
                    completionLatch.countDown();
                }
            });
        }
        
        try {
            completionLatch.await();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        
        double recoveryRate = timedOutLocks.get() > 0 ? (double) recoveredLocks.get() / timedOutLocks.get() : 0;
        
        result.setTotalOperations(concurrentUsers);
        result.setSuccessfulOperations(recoveredLocks.get());
        result.setFailedOperations(errors.get());
        result.setTimeoutCount(timedOutLocks.get());
        result.setRecoveryRate(recoveryRate);
        
        logger.info("Lock timeout recovery test completed: {} timeouts, {} recovered, {:.2f}% recovery rate", 
            timedOutLocks.get(), recoveredLocks.get(), recoveryRate * 100);
        
        return result;
    }
    
    /**
     * Comprehensive Load Test Suite
     * Runs all load testing scenarios and provides comprehensive results
     */
    public LoadTestSuiteResult runComprehensiveLoadTest() {
        logger.info("Starting comprehensive load test suite");
        
        LoadTestSuiteResult suiteResult = new LoadTestSuiteResult();
        
        // Run all scenarios
        LoadTestResult concurrentTest = runConcurrentLockAcquisitionTest(50, 2);
        LoadTestResult highFrequencyTest = runHighFrequencyOperationsTest(100, 1);
        LoadTestResult timeoutTest = runLockTimeoutRecoveryTest(20, 30);
        
        suiteResult.addResult(concurrentTest);
        suiteResult.addResult(highFrequencyTest);
        suiteResult.addResult(timeoutTest);
        
        // Calculate overall metrics
        suiteResult.calculateOverallMetrics();
        
        logger.info("Comprehensive load test suite completed");
        return suiteResult;
    }
    
    // Simulation methods (would integrate with actual lock service)
    private boolean simulateLockAcquisition(String moduleName, long recordId, String businessUnit, int userId) {
        // Simulate lock acquisition logic
        return random.nextDouble() > 0.2; // 80% success rate
    }
    
    private void simulateLockRelease(String moduleName, long recordId, String businessUnit, int userId) {
        // Simulate lock release
    }
    
    private boolean checkLockValidity(String moduleName, long recordId, String businessUnit, int userId) {
        // Simulate lock validity check
        return random.nextBoolean();
    }
    
    private boolean performRandomLockOperation(String moduleName, long recordId, String businessUnit) {
        // Simulate random lock operation
        return random.nextDouble() > 0.1; // 90% success rate
    }
    
    private String getRandomModule() {
        String[] modules = {"NC", "CA", "IP", "AM", "GT"};
        return modules[random.nextInt(modules.length)];
    }
    
    public void shutdown() {
        testExecutor.shutdown();
    }
}

// Supporting classes for load test results
class LoadTestResult {
    private String testName;
    private int totalOperations;
    private int successfulOperations;
    private int failedOperations;
    private double successRate;
    private double averageResponseTime;
    private double contentionRate;
    private double throughput;
    private long testDuration;
    private int concurrentUsers;
    private int timeoutCount;
    private double recoveryRate;
    
    public LoadTestResult(String testName) {
        this.testName = testName;
    }
    
    // Getters and setters...
    public String getTestName() { return testName; }
    public int getTotalOperations() { return totalOperations; }
    public void setTotalOperations(int totalOperations) { this.totalOperations = totalOperations; }
    public double getSuccessRate() { return successRate; }
    public void setSuccessRate(double successRate) { this.successRate = successRate; }
    public double getAverageResponseTime() { return averageResponseTime; }
    public void setAverageResponseTime(double averageResponseTime) { this.averageResponseTime = averageResponseTime; }
    // ... other getters and setters
}

class LoadTestSuiteResult {
    private List<LoadTestResult> testResults = new ArrayList<>();
    private double overallSuccessRate;
    private double overallAverageResponseTime;
    private int totalOperations;
    
    public void addResult(LoadTestResult result) {
        testResults.add(result);
    }
    
    public void calculateOverallMetrics() {
        if (testResults.isEmpty()) return;
        
        totalOperations = testResults.stream().mapToInt(LoadTestResult::getTotalOperations).sum();
        // Calculate other overall metrics...
    }
    
    // Getters...
    public List<LoadTestResult> getTestResults() { return testResults; }
    public double getOverallSuccessRate() { return overallSuccessRate; }
}