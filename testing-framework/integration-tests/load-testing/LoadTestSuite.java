package com.tiptech.integrationtest.load;

import com.tiptech.integrationtest.config.IntegrationTestConfiguration;
import com.tiptech.integrationtest.utils.TestDataHelper;
import com.tiptech.integrationtest.utils.PerformanceMetrics;
import com.tiptech.integrationtest.utils.WebSocketTestClient;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.time.Instant;
import java.time.Duration;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Load testing suite for lock operations under high concurrency
 * Tests system performance and reliability under sustained load
 */
@SpringBootTest
@SpringJUnitConfig(IntegrationTestConfiguration.class)
@ActiveProfiles("integration-test")
public class LoadTestSuite {

    @Autowired
    private TestDataHelper testDataHelper;

    private ExecutorService loadTestExecutor;
    private PerformanceMetrics performanceMetrics;
    private List<WebSocketTestClient> activeClients;

    @BeforeEach
    void setUp() {
        loadTestExecutor = Executors.newFixedThreadPool(100);
        performanceMetrics = new PerformanceMetrics();
        activeClients = new ArrayList<>();
        testDataHelper.setupTestData();
    }

    @AfterEach
    void tearDown() {
        activeClients.forEach(WebSocketTestClient::disconnect);
        activeClients.clear();
        
        if (loadTestExecutor != null) {
            loadTestExecutor.shutdown();
            try {
                if (!loadTestExecutor.awaitTermination(30, TimeUnit.SECONDS)) {
                    loadTestExecutor.shutdownNow();
                }
            } catch (InterruptedException e) {
                loadTestExecutor.shutdownNow();
            }
        }
        
        testDataHelper.cleanupTestData();
    }

    @Test
    @DisplayName("Load test: High volume concurrent lock operations")
    void testHighVolumeLockOperations() throws InterruptedException {
        int targetRPS = IntegrationTestConfiguration.TestProperties.TARGET_RPS;
        int testDurationSeconds = 60;
        int totalOperations = targetRPS * testDurationSeconds;
        
        CountDownLatch completionLatch = new CountDownLatch(totalOperations);
        AtomicLong totalResponseTime = new AtomicLong(0);
        AtomicInteger successfulOperations = new AtomicInteger(0);
        AtomicInteger failedOperations = new AtomicInteger(0);
        Map<String, Integer> errorCounts = new ConcurrentHashMap<>();

        Instant testStart = Instant.now();
        
        // Generate load with controlled rate
        ScheduledExecutorService rateController = Executors.newScheduledThreadPool(10);
        
        for (int i = 0; i < totalOperations; i++) {
            final int operationId = i;
            final String ncId = "NC-" + (1001 + (i % 5)); // Distribute across 5 NC records
            final String userId = "load_user_" + (i % 50); // 50 concurrent users
            
            // Schedule operation to maintain target RPS
            long delay = (i * 1000L) / targetRPS;
            
            rateController.schedule(() -> {
                loadTestExecutor.submit(() -> {
                    long operationStart = System.currentTimeMillis();
                    
                    try {
                        WebSocketTestClient client = new WebSocketTestClient(userId + "_" + operationId);
                        synchronized (activeClients) {
                            activeClients.add(client);
                        }
                        
                        // Perform lock operation cycle
                        boolean lockSuccess = client.requestNCLock(ncId);
                        
                        if (lockSuccess) {
                            // Simulate brief work
                            Thread.sleep(50 + (operationId % 100)); // 50-150ms work
                            
                            // Save operation
                            boolean saveSuccess = client.saveNCChanges(ncId, "LOAD_TEST", 
                                                                     "Load test data " + operationId);
                            
                            client.releaseNCLock(ncId);
                            
                            if (saveSuccess) {
                                successfulOperations.incrementAndGet();
                            } else {
                                failedOperations.incrementAndGet();
                                errorCounts.merge("SAVE_FAILED", 1, Integer::sum);
                            }
                        } else {
                            failedOperations.incrementAndGet();
                            errorCounts.merge("LOCK_TIMEOUT", 1, Integer::sum);
                        }
                        
                    } catch (Exception e) {
                        failedOperations.incrementAndGet();
                        errorCounts.merge(e.getClass().getSimpleName(), 1, Integer::sum);
                    } finally {
                        long operationEnd = System.currentTimeMillis();
                        totalResponseTime.addAndGet(operationEnd - operationStart);
                        completionLatch.countDown();
                    }
                });
            }, delay, TimeUnit.MILLISECONDS);
        }

        // Wait for test completion
        assertTrue(completionLatch.await(testDurationSeconds + 30, TimeUnit.SECONDS),
                  "Load test should complete within expected time");
        
        rateController.shutdown();
        
        Instant testEnd = Instant.now();
        Duration testDuration = Duration.between(testStart, testEnd);

        // Analyze results
        analyzeLoadTestResults(totalOperations, successfulOperations.get(), failedOperations.get(),
                             totalResponseTime.get(), testDuration, errorCounts);
    }

    @Test
    @DisplayName("Stress test: Lock contention under extreme load")
    void testExtremeLockContention() throws InterruptedException {
        // Focus on single NC record with many concurrent users
        String singleNCId = "NC-STRESS-TEST";
        int concurrentUsers = 100;
        int operationsPerUser = 10;
        
        CountDownLatch allUsersReady = new CountDownLatch(concurrentUsers);
        CountDownLatch startSignal = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(concurrentUsers);
        
        AtomicInteger totalLockAttempts = new AtomicInteger(0);
        AtomicInteger successfulLocks = new AtomicInteger(0);
        AtomicInteger lockTimeouts = new AtomicInteger(0);
        Map<String, Long> userResponseTimes = new ConcurrentHashMap<>();

        for (int userId = 0; userId < concurrentUsers; userId++) {
            final String user = "stress_user_" + userId;
            
            loadTestExecutor.submit(() -> {
                try {
                    WebSocketTestClient client = new WebSocketTestClient(user);
                    synchronized (activeClients) {
                        activeClients.add(client);
                    }
                    
                    allUsersReady.countDown();
                    startSignal.await(); // Wait for all users to be ready
                    
                    long userStartTime = System.currentTimeMillis();
                    
                    for (int op = 0; op < operationsPerUser; op++) {
                        totalLockAttempts.incrementAndGet();
                        
                        boolean lockAcquired = client.requestNCLock(singleNCId);
                        
                        if (lockAcquired) {
                            successfulLocks.incrementAndGet();
                            
                            // Brief critical section
                            Thread.sleep(10);
                            client.saveNCChanges(singleNCId, "STRESS_TEST", "Data from " + user);
                            client.releaseNCLock(singleNCId);
                        } else {
                            lockTimeouts.incrementAndGet();
                        }
                        
                        // Brief pause between operations
                        Thread.sleep(5);
                    }
                    
                    long userEndTime = System.currentTimeMillis();
                    userResponseTimes.put(user, userEndTime - userStartTime);
                    
                } catch (Exception e) {
                    fail("Stress test user failed: " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        // Wait for all users to be ready, then start the stress test
        assertTrue(allUsersReady.await(30, TimeUnit.SECONDS),
                  "All users should be ready within 30 seconds");
        
        startSignal.countDown(); // Start the stress test
        
        assertTrue(completionLatch.await(120, TimeUnit.SECONDS),
                  "Stress test should complete within 120 seconds");

        // Analyze stress test results
        analyzeStressTestResults(concurrentUsers, operationsPerUser, totalLockAttempts.get(),
                               successfulLocks.get(), lockTimeouts.get(), userResponseTimes);
    }

    @Test
    @DisplayName("Sustained load test: Long-running performance validation")
    void testSustainedLoadPerformance() throws InterruptedException {
        int sustainedMinutes = 5;
        int usersCount = 25;
        int operationsPerMinute = 60; // 1 operation per second per user
        
        CountDownLatch testCompletion = new CountDownLatch(usersCount);
        Map<String, List<Long>> userResponseTimes = new ConcurrentHashMap<>();
        AtomicInteger totalOperations = new AtomicInteger(0);
        AtomicInteger errors = new AtomicInteger(0);

        for (int userId = 0; userId < usersCount; userId++) {
            final String user = "sustained_user_" + userId;
            final String assignedNC = "NC-" + (2001 + (userId % 10)); // 10 NC records
            
            loadTestExecutor.submit(() -> {
                List<Long> responseTimes = new ArrayList<>();
                userResponseTimes.put(user, responseTimes);
                
                try {
                    WebSocketTestClient client = new WebSocketTestClient(user);
                    synchronized (activeClients) {
                        activeClients.add(client);
                    }
                    
                    long testEndTime = System.currentTimeMillis() + (sustainedMinutes * 60 * 1000);
                    
                    while (System.currentTimeMillis() < testEndTime) {
                        long opStart = System.currentTimeMillis();
                        
                        try {
                            if (client.requestNCLock(assignedNC)) {
                                Thread.sleep(200); // Simulate work
                                client.saveNCChanges(assignedNC, "SUSTAINED_TEST", 
                                                   "Sustained test data " + System.currentTimeMillis());
                                client.releaseNCLock(assignedNC);
                                totalOperations.incrementAndGet();
                            }
                        } catch (Exception e) {
                            errors.incrementAndGet();
                        }
                        
                        long opEnd = System.currentTimeMillis();
                        responseTimes.add(opEnd - opStart);
                        
                        // Maintain target rate (1 operation per second)
                        Thread.sleep(1000);
                    }
                    
                } catch (Exception e) {
                    errors.incrementAndGet();
                } finally {
                    testCompletion.countDown();
                }
            });
        }

        assertTrue(testCompletion.await(sustainedMinutes + 2, TimeUnit.MINUTES),
                  "Sustained load test should complete within expected time");

        // Analyze sustained load results
        analyzeSustainedLoadResults(sustainedMinutes, usersCount, totalOperations.get(),
                                  errors.get(), userResponseTimes);
    }

    private void analyzeLoadTestResults(int totalOps, int successful, int failed, long totalResponseTime,
                                      Duration testDuration, Map<String, Integer> errorCounts) {
        
        double successRate = (double) successful / totalOps;
        double avgResponseTime = (double) totalResponseTime / totalOps;
        double actualRPS = (double) totalOps / testDuration.getSeconds();

        System.out.println("\n=== Load Test Results ===");
        System.out.println("Total operations: " + totalOps);
        System.out.println("Successful: " + successful);
        System.out.println("Failed: " + failed);
        System.out.println("Success rate: " + String.format("%.2f%%", successRate * 100));
        System.out.println("Average response time: " + String.format("%.2f ms", avgResponseTime));
        System.out.println("Actual RPS: " + String.format("%.2f", actualRPS));
        System.out.println("Test duration: " + testDuration.getSeconds() + " seconds");
        System.out.println("Error breakdown: " + errorCounts);

        // Validate performance thresholds
        assertTrue(successRate >= 0.99, 
                  "Success rate should be at least 99%: " + (successRate * 100) + "%");
        assertTrue(avgResponseTime <= IntegrationTestConfiguration.TestProperties.MAX_RESPONSE_TIME_MS,
                  "Average response time should be under " + 
                  IntegrationTestConfiguration.TestProperties.MAX_RESPONSE_TIME_MS + "ms: " + avgResponseTime + "ms");
    }

    private void analyzeStressTestResults(int users, int opsPerUser, int totalAttempts,
                                        int successful, int timeouts, Map<String, Long> userTimes) {
        
        double lockSuccessRate = (double) successful / totalAttempts;
        double avgUserTime = userTimes.values().stream().mapToLong(Long::longValue).average().orElse(0.0);

        System.out.println("\n=== Stress Test Results ===");
        System.out.println("Concurrent users: " + users);
        System.out.println("Operations per user: " + opsPerUser);
        System.out.println("Total lock attempts: " + totalAttempts);
        System.out.println("Successful locks: " + successful);
        System.out.println("Lock timeouts: " + timeouts);
        System.out.println("Lock success rate: " + String.format("%.2f%%", lockSuccessRate * 100));
        System.out.println("Average user completion time: " + String.format("%.2f ms", avgUserTime));

        // Validate stress test results
        assertTrue(lockSuccessRate > 0.8, 
                  "Lock success rate should be above 80% under stress: " + (lockSuccessRate * 100) + "%");
        assertTrue(timeouts < totalAttempts * 0.3, 
                  "Lock timeouts should be under 30% of attempts");
    }

    private void analyzeSustainedLoadResults(int minutes, int users, int totalOps, int errors,
                                           Map<String, List<Long>> userResponseTimes) {
        
        double errorRate = (double) errors / totalOps;
        double avgResponseTime = userResponseTimes.values().stream()
                .flatMap(List::stream)
                .mapToLong(Long::longValue)
                .average()
                .orElse(0.0);

        System.out.println("\n=== Sustained Load Test Results ===");
        System.out.println("Test duration: " + minutes + " minutes");
        System.out.println("Concurrent users: " + users);
        System.out.println("Total operations: " + totalOps);
        System.out.println("Errors: " + errors);
        System.out.println("Error rate: " + String.format("%.2f%%", errorRate * 100));
        System.out.println("Average response time: " + String.format("%.2f ms", avgResponseTime));

        // Validate sustained performance
        assertTrue(errorRate < 0.01, 
                  "Error rate should be under 1% for sustained load: " + (errorRate * 100) + "%");
        assertTrue(avgResponseTime <= IntegrationTestConfiguration.TestProperties.MAX_RESPONSE_TIME_MS * 1.5,
                  "Response time should remain reasonable under sustained load");
    }
}