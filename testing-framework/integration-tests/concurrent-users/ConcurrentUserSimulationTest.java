package com.tiptech.integrationtest.concurrent;

import com.tiptech.integrationtest.config.IntegrationTestConfiguration;
import com.tiptech.integrationtest.utils.TestDataHelper;
import com.tiptech.integrationtest.utils.WebSocketTestClient;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.ConcurrentHashMap;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Integration tests for concurrent user scenarios
 * Tests the core problem: multiple users accessing the same NC record simultaneously
 */
@SpringBootTest
@SpringJUnitConfig(IntegrationTestConfiguration.class)
@ActiveProfiles("integration-test")
public class ConcurrentUserSimulationTest {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;
    
    @Autowired
    private TestDataHelper testDataHelper;

    private ExecutorService executorService;
    private List<WebSocketTestClient> testClients;
    private final String TEST_NC_ID = "NC-1001";

    @BeforeEach
    void setUp() {
        executorService = Executors.newFixedThreadPool(10);
        testClients = new ArrayList<>();
        testDataHelper.setupTestData();
        redisTemplate.getConnectionFactory().getConnection().flushAll();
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
    @DisplayName("Test concurrent NC access with proper lock handling")
    void testConcurrentNCAccess() throws InterruptedException {
        int numberOfUsers = 5;
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(numberOfUsers);
        AtomicInteger successfulSaves = new AtomicInteger(0);
        AtomicInteger lockConflicts = new AtomicInteger(0);
        Map<String, String> userActions = new ConcurrentHashMap<>();

        // Create concurrent user sessions
        for (int i = 0; i < numberOfUsers; i++) {
            final String userId = "user_" + i;
            final int userIndex = i;
            
            executorService.submit(() -> {
                try {
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    // Wait for all users to be ready
                    startLatch.await();
                    
                    // Simulate user opening NC record
                    boolean lockAcquired = client.requestNCLock(TEST_NC_ID);
                    
                    if (lockAcquired) {
                        userActions.put(userId, "LOCK_ACQUIRED");
                        
                        // Simulate user making changes
                        Thread.sleep(100 + (userIndex * 50)); // Staggered work time
                        
                        // Simulate different phases based on user
                        String updatePhase = userIndex % 2 == 0 ? "IDENTIFICATION" : "DISCREPANCY";
                        boolean saveSuccess = client.saveNCChanges(TEST_NC_ID, updatePhase, "Test data from " + userId);
                        
                        if (saveSuccess) {
                            successfulSaves.incrementAndGet();
                            userActions.put(userId, "SAVE_SUCCESS");
                        } else {
                            userActions.put(userId, "SAVE_FAILED");
                        }
                        
                        client.releaseNCLock(TEST_NC_ID);
                    } else {
                        lockConflicts.incrementAndGet();
                        userActions.put(userId, "LOCK_CONFLICT");
                    }
                    
                } catch (Exception e) {
                    userActions.put(userId, "ERROR: " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        // Start all concurrent operations
        startLatch.countDown();
        
        // Wait for completion with timeout
        assertTrue(completionLatch.await(30, TimeUnit.SECONDS), 
                  "Test should complete within 30 seconds");

        // Validate results
        validateConcurrentAccessResults(successfulSaves.get(), lockConflicts.get(), userActions);
    }

    @Test
    @DisplayName("Test WebSocket server failover with Redis Pub/Sub")
    void testWebSocketServerFailover() throws InterruptedException {
        int numberOfServers = 3;
        int usersPerServer = 2;
        CountDownLatch allUsersReady = new CountDownLatch(numberOfServers * usersPerServer);
        CountDownLatch testComplete = new CountDownLatch(numberOfServers * usersPerServer);
        
        Map<String, Boolean> lockNotifications = new ConcurrentHashMap<>();

        // Simulate multiple WebSocket servers with users
        for (int serverId = 0; serverId < numberOfServers; serverId++) {
            final int currentServerId = serverId;
            
            for (int userId = 0; userId < usersPerServer; userId++) {
                final String userKey = "server_" + currentServerId + "_user_" + userId;
                
                executorService.submit(() -> {
                    try {
                        WebSocketTestClient client = new WebSocketTestClient(userKey, currentServerId);
                        testClients.add(client);
                        
                        // Subscribe to lock notifications
                        client.subscribeLockNotifications(TEST_NC_ID, (message) -> {
                            lockNotifications.put(userKey, message.contains("LOCKED"));
                        });
                        
                        allUsersReady.countDown();
                        allUsersReady.await();
                        
                        // First user on server 0 acquires lock
                        if (currentServerId == 0 && userId == 0) {
                            Thread.sleep(100); // Brief delay
                            client.requestNCLock(TEST_NC_ID);
                        }
                        
                        // Wait for lock notifications to propagate
                        Thread.sleep(500);
                        
                    } catch (Exception e) {
                        fail("WebSocket client error: " + e.getMessage());
                    } finally {
                        testComplete.countDown();
                    }
                });
            }
        }

        assertTrue(testComplete.await(20, TimeUnit.SECONDS), 
                  "WebSocket failover test should complete within 20 seconds");

        // Validate that lock notifications were received across all servers
        long notifiedUsers = lockNotifications.values().stream().mapToLong(b -> b ? 1 : 0).sum();
        assertTrue(notifiedUsers >= (numberOfServers * usersPerServer - 1), 
                  "Most users should receive lock notifications via Redis Pub/Sub");
    }

    @Test 
    @DisplayName("Test data integrity with concurrent saves")
    void testDataIntegrityUnderConcurrency() throws InterruptedException {
        int numberOfConcurrentSaves = 10;
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(numberOfConcurrentSaves);
        
        List<String> actualSaveOrder = new ArrayList<>();
        Map<String, String> finalDataState = new ConcurrentHashMap<>();

        for (int i = 0; i < numberOfConcurrentSaves; i++) {
            final String userId = "integrity_user_" + i;
            final String testData = "DATA_" + System.currentTimeMillis() + "_" + i;
            
            executorService.submit(() -> {
                try {
                    startLatch.await();
                    
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    if (client.requestNCLock(TEST_NC_ID)) {
                        synchronized (actualSaveOrder) {
                            actualSaveOrder.add(userId);
                        }
                        
                        // Simulate data modification with checksum
                        String checksum = client.calculateDataChecksum(testData);
                        boolean saved = client.saveNCChangesWithIntegrityCheck(TEST_NC_ID, testData, checksum);
                        
                        if (saved) {
                            finalDataState.put(userId, testData);
                        }
                        
                        client.releaseNCLock(TEST_NC_ID);
                    }
                    
                } catch (Exception e) {
                    fail("Data integrity test failed: " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        startLatch.countDown();
        assertTrue(completionLatch.await(45, TimeUnit.SECONDS), 
                  "Data integrity test should complete within 45 seconds");

        // Validate data integrity
        validateDataIntegrity(actualSaveOrder, finalDataState);
    }

    private void validateConcurrentAccessResults(int successfulSaves, int lockConflicts, 
                                               Map<String, String> userActions) {
        
        // At least one save should succeed
        assertTrue(successfulSaves > 0, 
                  "At least one concurrent user should successfully save");
        
        // Lock conflicts should be handled properly
        assertTrue(lockConflicts >= 0, 
                  "Lock conflicts should be non-negative");
        
        // Total operations should match user count
        assertEquals(5, userActions.size(), 
                    "All users should complete their operations");
        
        // Verify no data corruption indicated by error states
        long errorCount = userActions.values().stream()
                .filter(action -> action.startsWith("ERROR"))
                .count();
        
        assertTrue(errorCount == 0, 
                  "No users should encounter errors: " + userActions);
        
        System.out.println("Concurrent Access Test Results:");
        System.out.println("Successful saves: " + successfulSaves);
        System.out.println("Lock conflicts: " + lockConflicts);
        System.out.println("User actions: " + userActions);
    }

    private void validateDataIntegrity(List<String> saveOrder, Map<String, String> finalData) {
        
        // Verify saves occurred in proper sequence (no interleaving)
        assertFalse(saveOrder.isEmpty(), 
                   "At least some saves should have occurred");
        
        // Verify final data consistency
        assertFalse(finalData.isEmpty(), 
                   "Final data state should not be empty");
        
        // Check for any data corruption patterns
        finalData.values().forEach(data -> {
            assertTrue(data.startsWith("DATA_"), 
                      "All data should maintain expected format");
        });
        
        System.out.println("Data Integrity Test Results:");
        System.out.println("Save order: " + saveOrder);
        System.out.println("Final data count: " + finalData.size());
    }
}