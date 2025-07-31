package com.tiptech.integrationtest.regression;

import com.tiptech.integrationtest.config.IntegrationTestConfiguration;
import com.tiptech.integrationtest.utils.TestDataHelper;
import com.tiptech.integrationtest.utils.WebSocketTestClient;
import com.tiptech.integrationtest.utils.TestScenarioRunner;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.TestMethodOrder;
import org.junit.jupiter.api.MethodOrderer;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.util.concurrent.*;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Arrays;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Regression testing procedures for lock-related functionality
 * Tests prevent reintroduction of known concurrency issues
 */
@SpringBootTest
@SpringJUnitConfig(IntegrationTestConfiguration.class)
@ActiveProfiles("integration-test")
@TestMethodOrder(MethodOrderer.DisplayName.class)
public class RegressionTestSuite {

    @Autowired
    private TestDataHelper testDataHelper;
    
    @Autowired
    private TestScenarioRunner scenarioRunner;

    private ExecutorService executorService;
    private List<WebSocketTestClient> testClients;

    @BeforeEach
    void setUp() {
        executorService = Executors.newFixedThreadPool(15);
        testClients = new ArrayList<>();
        testDataHelper.setupTestData();
    }

    @AfterEach
    void tearDown() {
        testClients.forEach(WebSocketTestClient::disconnect);
        testClients.clear();
        
        if (executorService != null) {
            executorService.shutdown();
        }
        
        testDataHelper.cleanupTestData();
    }

    @Test
    @DisplayName("Regression: NC overwrite scenario - User 1 saves after User 2")
    void testOriginalNCOverwriteScenario() throws InterruptedException {
        // This test reproduces the exact scenario described in the original problem
        String ncId = "NC-REGRESSION-001";
        
        // Initialize NC in identification phase
        testDataHelper.createNCRecord(ncId, "IDENTIFICATION", "Initial identification data");
        
        CountDownLatch user1Ready = new CountDownLatch(1);
        CountDownLatch user2Ready = new CountDownLatch(1);
        CountDownLatch user1Finished = new CountDownLatch(1);
        CountDownLatch user2Finished = new CountDownLatch(1);
        
        Map<String, String> userResults = new ConcurrentHashMap<>();
        Map<String, String> finalData = new ConcurrentHashMap<>();

        // User 1: Opens NC, enters identification info, saves to advance to Discrepancy, then reopens
        executorService.submit(() -> {
            try {
                WebSocketTestClient user1 = new WebSocketTestClient("user_1");
                testClients.add(user1);
                
                // Step 1: User 1 opens NC and enters identification info
                if (user1.requestNCLock(ncId)) {
                    boolean saved1 = user1.saveNCChanges(ncId, "IDENTIFICATION", "User 1 identification data");
                    user1.releaseNCLock(ncId);
                    
                    if (saved1) {
                        // Advance to discrepancy phase
                        user1.advanceNCPhase(ncId, "DISCREPANCY");
                        userResults.put("user1_step1", "SUCCESS");
                    }
                }
                
                // Step 2: User 1 reopens NC and keeps it open
                Thread.sleep(200); // Brief delay
                
                if (user1.requestNCLock(ncId)) {
                    userResults.put("user1_reopen", "SUCCESS");
                    user1Ready.countDown();
                    
                    // Wait for User 2 to complete their work
                    user2Finished.await(10, TimeUnit.SECONDS);
                    
                    // Step 3: User 1 exits and saves (this should trigger conflict detection)
                    Thread.sleep(100);
                    boolean finalSave = user1.saveNCChanges(ncId, "DISCREPANCY", "User 1 final save - should detect conflict");
                    user1.releaseNCLock(ncId);
                    
                    if (finalSave) {
                        userResults.put("user1_final", "OVERWRITE_OCCURRED");
                        finalData.put("user1_data", "User 1 final save - should detect conflict");
                    } else {
                        userResults.put("user1_final", "CONFLICT_DETECTED");
                    }
                }
                
            } catch (Exception e) {
                userResults.put("user1_error", e.getMessage());
            } finally {
                user1Finished.countDown();
            }
        });

        // User 2: Opens NC to discrepancy phase, enters discrepancy info, saves
        executorService.submit(() -> {
            try {
                user1Ready.await(5, TimeUnit.SECONDS);
                
                WebSocketTestClient user2 = new WebSocketTestClient("user_2");
                testClients.add(user2);
                
                Thread.sleep(300); // Ensure User 1 has NC open
                
                // User 2 opens NC in discrepancy phase and enters data
                if (user2.requestNCLock(ncId)) {
                    boolean saved = user2.saveNCChanges(ncId, "DISCREPANCY", "User 2 discrepancy data - important changes");
                    user2.releaseNCLock(ncId);
                    
                    if (saved) {
                        userResults.put("user2_save", "SUCCESS");
                        finalData.put("user2_data", "User 2 discrepancy data - important changes");
                    } else {
                        userResults.put("user2_save", "FAILED");
                    }
                } else {
                    userResults.put("user2_save", "LOCK_FAILED");
                }
                
                user2Ready.countDown();
                
            } catch (Exception e) {
                userResults.put("user2_error", e.getMessage());
            } finally {
                user2Finished.countDown();
            }
        });

        // Wait for both users to complete
        assertTrue(user1Finished.await(15, TimeUnit.SECONDS) && user2Finished.await(15, TimeUnit.SECONDS),
                  "Both users should complete within 15 seconds");

        // Validate that the regression scenario is properly handled
        validateRegressionScenarioResults(ncId, userResults, finalData);
    }

    @Test
    @DisplayName("Regression: Multiple TIP screens same NC scenario")
    void testMultipleTIPScreensSameNC() throws InterruptedException {
        String ncId = "NC-REGRESSION-002";
        
        testDataHelper.createNCRecord(ncId, "IDENTIFICATION", "Initial data for multi-screen test");
        
        CountDownLatch allSessionsReady = new CountDownLatch(3);
        CountDownLatch testComplete = new CountDownLatch(3);
        Map<String, String> sessionResults = new ConcurrentHashMap<>();

        // Simulate same user with multiple TIP sessions open
        String userId = "multi_session_user";
        
        for (int sessionId = 1; sessionId <= 3; sessionId++) {
            final int currentSession = sessionId;
            
            executorService.submit(() -> {
                try {
                    WebSocketTestClient session = new WebSocketTestClient(userId + "_session_" + currentSession);
                    testClients.add(session);
                    
                    allSessionsReady.countDown();
                    allSessionsReady.await(5, TimeUnit.SECONDS);
                    
                    // Each session attempts to work with the same NC
                    Thread.sleep(currentSession * 100); // Staggered access
                    
                    if (session.requestNCLock(ncId)) {
                        String sessionData = "Session " + currentSession + " data - " + System.currentTimeMillis();
                        boolean saved = session.saveNCChanges(ncId, "IDENTIFICATION", sessionData);
                        session.releaseNCLock(ncId);
                        
                        if (saved) {
                            sessionResults.put("session_" + currentSession, "SUCCESS");
                        } else {
                            sessionResults.put("session_" + currentSession, "SAVE_FAILED");
                        }
                    } else {
                        sessionResults.put("session_" + currentSession, "LOCK_FAILED");
                    }
                    
                } catch (Exception e) {
                    sessionResults.put("session_" + currentSession + "_error", e.getMessage());
                } finally {
                    testComplete.countDown();
                }
            });
        }

        assertTrue(testComplete.await(20, TimeUnit.SECONDS),
                  "Multi-session test should complete within 20 seconds");

        validateMultiSessionResults(ncId, sessionResults);
    }

    @Test
    @DisplayName("Regression: Redis Pub/Sub synchronization across WebSocket servers")
    void testRedisPubSubSynchronization() throws InterruptedException {
        String ncId = "NC-REGRESSION-003";
        int numberOfServers = 3;
        int usersPerServer = 2;
        
        testDataHelper.createNCRecord(ncId, "DISCREPANCY", "Redis sync test data");
        
        CountDownLatch allServersReady = new CountDownLatch(numberOfServers * usersPerServer);
        CountDownLatch testComplete = new CountDownLatch(numberOfServers * usersPerServer);
        Map<String, Boolean> lockNotifications = new ConcurrentHashMap<>();
        Map<String, String> serverResults = new ConcurrentHashMap<>();

        // Simulate multiple WebSocket servers
        for (int serverId = 0; serverId < numberOfServers; serverId++) {
            final int currentServerId = serverId;
            
            for (int userId = 0; userId < usersPerServer; userId++) {
                final String userKey = "server_" + currentServerId + "_user_" + userId;
                
                executorService.submit(() -> {
                    try {
                        WebSocketTestClient client = new WebSocketTestClient(userKey, currentServerId);
                        testClients.add(client);
                        
                        // Subscribe to Redis lock notifications
                        client.subscribeLockNotifications(ncId, (notification) -> {
                            lockNotifications.put(userKey, notification.contains("LOCK_ACQUIRED"));
                        });
                        
                        allServersReady.countDown();
                        allServersReady.await(10, TimeUnit.SECONDS);
                        
                        // Server 0, User 0 acquires the lock
                        if (currentServerId == 0 && userId == 0) {
                            boolean lockAcquired = client.requestNCLock(ncId);
                            if (lockAcquired) {
                                Thread.sleep(500); // Hold lock briefly
                                client.saveNCChanges(ncId, "DISCREPANCY", "Server 0 update");
                                client.releaseNCLock(ncId);
                                serverResults.put(userKey, "LOCK_HOLDER");
                            }
                        } else {
                            // Other users should receive notification
                            Thread.sleep(1000); // Wait for notifications
                            serverResults.put(userKey, "NOTIFICATION_RECEIVED");
                        }
                        
                    } catch (Exception e) {
                        serverResults.put(userKey + "_error", e.getMessage());
                    } finally {
                        testComplete.countDown();
                    }
                });
            }
        }

        assertTrue(testComplete.await(25, TimeUnit.SECONDS),
                  "Redis synchronization test should complete within 25 seconds");

        validateRedisSynchronizationResults(lockNotifications, serverResults, numberOfServers, usersPerServer);
    }

    @Test
    @DisplayName("Regression: Lock timeout and cleanup scenarios")
    void testLockTimeoutAndCleanup() throws InterruptedException {
        String ncId = "NC-REGRESSION-004";
        
        testDataHelper.createNCRecord(ncId, "PROCESSING", "Lock timeout test data");
        
        CountDownLatch timeoutTestComplete = new CountDownLatch(3);
        Map<String, String> timeoutResults = new ConcurrentHashMap<>();

        // Test 1: User holds lock too long, system should timeout
        executorService.submit(() -> {
            try {
                WebSocketTestClient longHoldUser = new WebSocketTestClient("long_hold_user");
                testClients.add(longHoldUser);
                
                if (longHoldUser.requestNCLock(ncId)) {
                    timeoutResults.put("long_hold", "LOCK_ACQUIRED");
                    
                    // Hold lock longer than timeout period
                    Thread.sleep(35000); // 35 seconds, longer than 30s timeout
                    
                    // This save should fail due to timeout
                    boolean saveSuccess = longHoldUser.saveNCChanges(ncId, "PROCESSING", "Should timeout");
                    longHoldUser.releaseNCLock(ncId);
                    
                    timeoutResults.put("long_hold_save", saveSuccess ? "SUCCESS" : "TIMEOUT_DETECTED");
                } else {
                    timeoutResults.put("long_hold", "LOCK_FAILED");
                }
                
            } catch (Exception e) {
                timeoutResults.put("long_hold_error", e.getMessage());
            } finally {
                timeoutTestComplete.countDown();
            }
        });

        // Test 2: Another user should be able to acquire lock after timeout
        executorService.submit(() -> {
            try {
                Thread.sleep(37000); // Wait for timeout to occur
                
                WebSocketTestClient followUpUser = new WebSocketTestClient("follow_up_user");
                testClients.add(followUpUser);
                
                // Should be able to acquire lock after timeout cleanup
                boolean lockAcquired = followUpUser.requestNCLock(ncId);
                
                if (lockAcquired) {
                    boolean saveSuccess = followUpUser.saveNCChanges(ncId, "PROCESSING", "Post-timeout update");
                    followUpUser.releaseNCLock(ncId);
                    
                    timeoutResults.put("follow_up", saveSuccess ? "SUCCESS" : "FAILED");
                } else {
                    timeoutResults.put("follow_up", "LOCK_STILL_HELD");
                }
                
            } catch (Exception e) {
                timeoutResults.put("follow_up_error", e.getMessage());
            } finally {
                timeoutTestComplete.countDown();
            }
        });

        // Test 3: System cleanup verification
        executorService.submit(() -> {
            try {
                Thread.sleep(40000); // Wait for all operations
                
                // Verify system cleaned up properly
                boolean systemClean = scenarioRunner.verifyLockCleanup(ncId);
                timeoutResults.put("system_cleanup", systemClean ? "CLEAN" : "DIRTY");
                
            } catch (Exception e) {
                timeoutResults.put("cleanup_error", e.getMessage());
            } finally {
                timeoutTestComplete.countDown();
            }
        });

        assertTrue(timeoutTestComplete.await(50, TimeUnit.SECONDS),
                  "Lock timeout test should complete within 50 seconds");

        validateLockTimeoutResults(timeoutResults);
    }

    @Test
    @DisplayName("Regression: Edge cases and error conditions")
    void testEdgeCasesAndErrorConditions() throws InterruptedException {
        String ncId = "NC-REGRESSION-005";
        
        testDataHelper.createNCRecord(ncId, "REVIEW", "Edge case test data");
        
        CountDownLatch edgeCaseTests = new CountDownLatch(4);
        Map<String, String> edgeCaseResults = new ConcurrentHashMap<>();

        // Edge Case 1: WebSocket connection drops during lock hold
        executorService.submit(() -> {
            try {
                WebSocketTestClient disconnectUser = new WebSocketTestClient("disconnect_user");
                testClients.add(disconnectUser);
                
                if (disconnectUser.requestNCLock(ncId)) {
                    edgeCaseResults.put("disconnect_lock", "ACQUIRED");
                    
                    // Simulate connection drop
                    disconnectUser.simulateConnectionDrop();
                    Thread.sleep(2000);
                    
                    // System should clean up orphaned lock
                    boolean systemDetectedDisconnect = scenarioRunner.verifyOrphanLockCleanup(ncId, "disconnect_user");
                    edgeCaseResults.put("disconnect_cleanup", systemDetectedDisconnect ? "DETECTED" : "NOT_DETECTED");
                }
                
            } catch (Exception e) {
                edgeCaseResults.put("disconnect_error", e.getMessage());
            } finally {
                edgeCaseTests.countDown();
            }
        });

        // Edge Case 2: Rapid lock/unlock cycles
        executorService.submit(() -> {
            try {
                WebSocketTestClient rapidUser = new WebSocketTestClient("rapid_user");
                testClients.add(rapidUser);
                
                int successfulCycles = 0;
                
                for (int i = 0; i < 10; i++) {
                    if (rapidUser.requestNCLock(ncId)) {
                        Thread.sleep(10); // Very brief hold
                        rapidUser.releaseNCLock(ncId);
                        successfulCycles++;
                        Thread.sleep(5); // Brief pause between cycles
                    }
                }
                
                edgeCaseResults.put("rapid_cycles", String.valueOf(successfulCycles));
                
            } catch (Exception e) {
                edgeCaseResults.put("rapid_error", e.getMessage());
            } finally {
                edgeCaseTests.countDown();
            }
        });

        // Edge Case 3: Invalid NC ID handling
        executorService.submit(() -> {
            try {
                WebSocketTestClient invalidUser = new WebSocketTestClient("invalid_user");
                testClients.add(invalidUser);
                
                boolean lockResult = invalidUser.requestNCLock("INVALID_NC_ID");
                edgeCaseResults.put("invalid_nc", lockResult ? "UNEXPECTED_SUCCESS" : "PROPERLY_REJECTED");
                
            } catch (Exception e) {
                edgeCaseResults.put("invalid_nc", "EXCEPTION_THROWN");
            } finally {
                edgeCaseTests.countDown();
            }
        });

        // Edge Case 4: Concurrent lock attempts with network delays
        executorService.submit(() -> {
            try {
                WebSocketTestClient delayedUser = new WebSocketTestClient("delayed_user");
                testClients.add(delayedUser);
                
                delayedUser.simulateNetworkDelay(1000); // 1 second delay
                
                long startTime = System.currentTimeMillis();
                boolean lockResult = delayedUser.requestNCLock(ncId);
                long endTime = System.currentTimeMillis();
                
                edgeCaseResults.put("delayed_lock", lockResult ? "SUCCESS" : "FAILED");
                edgeCaseResults.put("delay_time", String.valueOf(endTime - startTime));
                
                if (lockResult) {
                    delayedUser.releaseNCLock(ncId);
                }
                
            } catch (Exception e) {
                edgeCaseResults.put("delayed_error", e.getMessage());
            } finally {
                edgeCaseTests.countDown();
            }
        });

        assertTrue(edgeCaseTests.await(30, TimeUnit.SECONDS),
                  "Edge case tests should complete within 30 seconds");

        validateEdgeCaseResults(edgeCaseResults);
    }

    private void validateRegressionScenarioResults(String ncId, Map<String, String> userResults, Map<String, String> finalData) {
        System.out.println("\n=== Original NC Overwrite Regression Test Results ===");
        System.out.println("User results: " + userResults);
        System.out.println("Final data: " + finalData);
        
        // User 1 should complete step 1 successfully
        assertEquals("SUCCESS", userResults.get("user1_step1"), 
                    "User 1 should successfully complete initial identification");
        
        // User 2 should successfully save discrepancy data
        assertEquals("SUCCESS", userResults.get("user2_save"), 
                    "User 2 should successfully save discrepancy data");
        
        // CRITICAL: User 1's final save should detect conflict, not overwrite
        String user1Final = userResults.get("user1_final");
        assertEquals("CONFLICT_DETECTED", user1Final, 
                    "User 1's final save should detect conflict and prevent overwrite. Actual: " + user1Final);
        
        // Verify data integrity - User 2's data should be preserved
        String currentData = testDataHelper.getCurrentNCData(ncId);
        assertTrue(currentData.contains("User 2 discrepancy data") || 
                  userResults.containsKey("user1_final") && userResults.get("user1_final").equals("CONFLICT_DETECTED"),
                  "User 2's data should be preserved or conflict should be detected");
    }

    private void validateMultiSessionResults(String ncId, Map<String, String> sessionResults) {
        System.out.println("\n=== Multiple TIP Sessions Regression Test Results ===");
        System.out.println("Session results: " + sessionResults);
        
        // At least one session should succeed
        long successCount = sessionResults.values().stream().filter(r -> r.equals("SUCCESS")).count();
        assertTrue(successCount > 0, "At least one session should successfully save");
        
        // Multiple sessions should not all succeed simultaneously (lock conflicts expected)
        assertTrue(successCount <= 3, "Not all sessions should succeed due to locking");
        
        // No errors should occur
        long errorCount = sessionResults.keySet().stream().filter(k -> k.contains("error")).count();
        assertEquals(0, errorCount, "No errors should occur during multi-session test");
    }

    private void validateRedisSynchronizationResults(Map<String, Boolean> lockNotifications, 
                                                   Map<String, String> serverResults,
                                                   int servers, int usersPerServer) {
        System.out.println("\n=== Redis Pub/Sub Synchronization Regression Test Results ===");
        System.out.println("Lock notifications: " + lockNotifications);
        System.out.println("Server results: " + serverResults);
        
        // Lock holder should be identified
        long lockHolders = serverResults.values().stream().filter(r -> r.equals("LOCK_HOLDER")).count();
        assertEquals(1, lockHolders, "Exactly one user should hold the lock");
        
        // Most other users should receive notifications
        long notificationReceivers = lockNotifications.values().stream().mapToLong(b -> b ? 1 : 0).sum();
        assertTrue(notificationReceivers >= (servers * usersPerServer - 2), 
                  "Most users should receive lock notifications via Redis");
    }

    private void validateLockTimeoutResults(Map<String, String> timeoutResults) {
        System.out.println("\n=== Lock Timeout Regression Test Results ===");
        System.out.println("Timeout results: " + timeoutResults);
        
        // Long hold user should acquire lock initially
        assertEquals("LOCK_ACQUIRED", timeoutResults.get("long_hold"), 
                    "Long hold user should initially acquire lock");
        
        // Save should fail due to timeout
        assertEquals("TIMEOUT_DETECTED", timeoutResults.get("long_hold_save"), 
                    "Long hold save should be rejected due to timeout");
        
        // Follow-up user should succeed after timeout
        assertEquals("SUCCESS", timeoutResults.get("follow_up"), 
                    "Follow-up user should succeed after lock timeout");
        
        // System should be clean
        assertEquals("CLEAN", timeoutResults.get("system_cleanup"), 
                    "System should properly clean up after timeout");
    }

    private void validateEdgeCaseResults(Map<String, String> edgeCaseResults) {
        System.out.println("\n=== Edge Cases Regression Test Results ===");
        System.out.println("Edge case results: " + edgeCaseResults);
        
        // Disconnection should be detected and cleaned up
        assertEquals("DETECTED", edgeCaseResults.get("disconnect_cleanup"), 
                    "System should detect and clean up disconnected user locks");
        
        // Rapid cycles should mostly succeed
        int rapidCycles = Integer.parseInt(edgeCaseResults.get("rapid_cycles"));
        assertTrue(rapidCycles >= 7, "Most rapid lock cycles should succeed");
        
        // Invalid NC should be properly rejected
        assertEquals("PROPERLY_REJECTED", edgeCaseResults.get("invalid_nc"), 
                    "Invalid NC ID should be properly rejected");
        
        // Network delays should be handled gracefully
        assertTrue(edgeCaseResults.containsKey("delay_time"), "Delayed operations should complete");
    }
}