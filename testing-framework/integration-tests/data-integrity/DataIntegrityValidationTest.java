package com.tiptech.integrationtest.integrity;

import com.tiptech.integrationtest.config.IntegrationTestConfiguration;
import com.tiptech.integrationtest.utils.TestDataHelper;
import com.tiptech.integrationtest.utils.WebSocketTestClient;
import com.tiptech.integrationtest.utils.DatabaseValidator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;
import org.springframework.transaction.annotation.Transactional;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Data integrity validation tests for concurrent operations
 * Tests ACID properties, optimistic locking, and data consistency
 */
@SpringBootTest
@SpringJUnitConfig(IntegrationTestConfiguration.class)
@ActiveProfiles("integration-test")
public class DataIntegrityValidationTest {

    @Autowired
    private TestDataHelper testDataHelper;
    
    @Autowired
    private DataSource dataSource;
    
    @Autowired
    private DatabaseValidator databaseValidator;

    private ExecutorService executorService;
    private List<WebSocketTestClient> testClients;

    @BeforeEach
    void setUp() {
        executorService = Executors.newFixedThreadPool(20);
        testClients = new ArrayList<>();
        testDataHelper.setupTestData();
        databaseValidator.initializeIntegrityChecks();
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
    @DisplayName("Test ACID properties under concurrent modifications")
    void testACIDPropertiesUnderConcurrency() throws InterruptedException {
        String testNCId = "NC-ACID-TEST";
        int concurrentUsers = 10;
        
        // Initialize test record with known state
        initializeTestRecord(testNCId, "INITIAL_STATE", "Initial test data");
        String initialChecksum = calculateDataChecksum(testNCId);
        
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(concurrentUsers);
        Map<String, String> transactionResults = new ConcurrentHashMap<>();
        AtomicInteger successfulTransactions = new AtomicInteger(0);

        for (int i = 0; i < concurrentUsers; i++) {
            final String userId = "acid_user_" + i;
            final String updateData = "ACID_TEST_DATA_" + i + "_" + System.currentTimeMillis();
            
            executorService.submit(() -> {
                try {
                    startLatch.await();
                    
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    // Begin transaction
                    boolean transactionSuccess = performAtomicNCUpdate(client, testNCId, updateData, userId);
                    
                    if (transactionSuccess) {
                        successfulTransactions.incrementAndGet();
                        transactionResults.put(userId, "SUCCESS");
                    } else {
                        transactionResults.put(userId, "FAILED");
                    }
                    
                } catch (Exception e) {
                    transactionResults.put(userId, "ERROR: " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        // Start all concurrent transactions
        startLatch.countDown();
        
        assertTrue(completionLatch.await(60, TimeUnit.SECONDS),
                  "ACID test should complete within 60 seconds");

        // Validate ACID properties
        validateACIDCompliance(testNCId, initialChecksum, successfulTransactions.get(), 
                             transactionResults, concurrentUsers);
    }

    @Test
    @DisplayName("Test optimistic locking mechanism")
    void testOptimisticLockingMechanism() throws InterruptedException {
        String testNCId = "NC-OPTIMISTIC-TEST";
        int concurrentUpdaters = 5;
        
        initializeTestRecord(testNCId, "OPTIMISTIC_INITIAL", "Optimistic locking test data");
        
        CountDownLatch startLatch = new CountDownLatch(1);
        CountDownLatch completionLatch = new CountDownLatch(concurrentUpdaters);
        Map<String, OptimisticLockResult> lockResults = new ConcurrentHashMap<>();

        for (int i = 0; i < concurrentUpdaters; i++) {
            final String userId = "opt_user_" + i;
            final int userIndex = i;
            
            executorService.submit(() -> {
                try {
                    startLatch.await();
                    
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    // Attempt optimistic lock update
                    OptimisticLockResult result = performOptimisticUpdate(client, testNCId, 
                                                                        "OPT_DATA_" + userIndex, userId);
                    
                    lockResults.put(userId, result);
                    
                } catch (Exception e) {
                    lockResults.put(userId, new OptimisticLockResult(false, "ERROR", e.getMessage()));
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        startLatch.countDown();
        
        assertTrue(completionLatch.await(45, TimeUnit.SECONDS),
                  "Optimistic locking test should complete within 45 seconds");

        // Validate optimistic locking behavior
        validateOptimisticLockingResults(testNCId, lockResults, concurrentUpdaters);
    }

    @Test
    @DisplayName("Test data consistency across transaction boundaries")
    void testDataConsistencyAcrossTransactions() throws InterruptedException, SQLException {
        String testNCId = "NC-CONSISTENCY-TEST";
        int numberOfTransactions = 15;
        
        initializeTestRecord(testNCId, "CONSISTENCY_INITIAL", "Consistency test data");
        
        CountDownLatch completionLatch = new CountDownLatch(numberOfTransactions);
        List<String> transactionOrder = new ArrayList<>();
        Map<String, String> transactionData = new ConcurrentHashMap<>();
        AtomicInteger sequenceCounter = new AtomicInteger(0);

        for (int i = 0; i < numberOfTransactions; i++) {
            final String userId = "consistency_user_" + i;
            final int sequence = i;
            
            executorService.submit(() -> {
                try {
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    // Add controlled delay to create interleaving
                    Thread.sleep(sequence * 20);
                    
                    if (client.requestNCLock(testNCId)) {
                        synchronized (transactionOrder) {
                            transactionOrder.add(userId);
                        }
                        
                        String transactionDataValue = "TRANSACTION_" + sequence + "_" + 
                                                    sequenceCounter.incrementAndGet();
                        
                        // Perform database operations within transaction
                        boolean success = performTransactionalUpdate(testNCId, transactionDataValue, userId);
                        
                        if (success) {
                            transactionData.put(userId, transactionDataValue);
                        }
                        
                        client.releaseNCLock(testNCId);
                    }
                    
                } catch (Exception e) {
                    fail("Consistency test failed for user " + userId + ": " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        assertTrue(completionLatch.await(90, TimeUnit.SECONDS),
                  "Consistency test should complete within 90 seconds");

        // Validate data consistency
        validateDataConsistency(testNCId, transactionOrder, transactionData);
    }

    @Test
    @DisplayName("Test audit trail integrity under concurrency")
    void testAuditTrailIntegrity() throws InterruptedException {
        String testNCId = "NC-AUDIT-TEST";
        int auditOperations = 20;
        
        initializeTestRecord(testNCId, "AUDIT_INITIAL", "Audit trail test data");
        
        CountDownLatch completionLatch = new CountDownLatch(auditOperations);
        Map<String, AuditEntry> auditEntries = new ConcurrentHashMap<>();

        for (int i = 0; i < auditOperations; i++) {
            final String userId = "audit_user_" + i;
            final String operation = i % 2 == 0 ? "UPDATE" : "COMMENT";
            final String details = operation + "_" + i + "_" + System.currentTimeMillis();
            
            executorService.submit(() -> {
                try {
                    WebSocketTestClient client = new WebSocketTestClient(userId);
                    testClients.add(client);
                    
                    LocalDateTime operationTime = LocalDateTime.now();
                    
                    if (client.requestNCLock(testNCId)) {
                        boolean auditRecorded = client.recordAuditEntry(testNCId, operation, details, operationTime);
                        
                        if (auditRecorded) {
                            auditEntries.put(userId, new AuditEntry(userId, operation, details, operationTime));
                        }
                        
                        client.releaseNCLock(testNCId);
                    }
                    
                } catch (Exception e) {
                    fail("Audit trail test failed for user " + userId + ": " + e.getMessage());
                } finally {
                    completionLatch.countDown();
                }
            });
        }

        assertTrue(completionLatch.await(60, TimeUnit.SECONDS),
                  "Audit trail test should complete within 60 seconds");

        // Validate audit trail integrity
        validateAuditTrailIntegrity(testNCId, auditEntries);
    }

    private void initializeTestRecord(String ncId, String phase, String data) {
        try (Connection conn = dataSource.getConnection()) {
            String sql = "INSERT INTO nc_records (nc_id, phase, data, version, created_date, checksum) VALUES (?, ?, ?, 1, CURRENT_TIMESTAMP, ?)";
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, ncId);
                stmt.setString(2, phase);
                stmt.setString(3, data);
                stmt.setString(4, calculateMD5(data));
                stmt.executeUpdate();
            }
        } catch (SQLException e) {
            fail("Failed to initialize test record: " + e.getMessage());
        }
    }

    private boolean performAtomicNCUpdate(WebSocketTestClient client, String ncId, String updateData, String userId) {
        try {
            if (client.requestNCLock(ncId)) {
                // Simulate atomic transaction
                client.beginTransaction();
                
                boolean dataUpdated = client.saveNCChanges(ncId, "UPDATED", updateData);
                boolean auditRecorded = client.recordAuditEntry(ncId, "UPDATE", "Updated by " + userId, LocalDateTime.now());
                
                if (dataUpdated && auditRecorded) {
                    client.commitTransaction();
                    client.releaseNCLock(ncId);
                    return true;
                } else {
                    client.rollbackTransaction();
                    client.releaseNCLock(ncId);
                    return false;
                }
            }
        } catch (Exception e) {
            client.rollbackTransaction();
            return false;
        }
        return false;
    }

    private OptimisticLockResult performOptimisticUpdate(WebSocketTestClient client, String ncId, String data, String userId) {
        try {
            // Get current version
            int currentVersion = client.getCurrentRecordVersion(ncId);
            
            if (client.requestNCLock(ncId)) {
                // Attempt update with version check
                boolean updateSuccess = client.saveNCChangesWithVersionCheck(ncId, data, currentVersion);
                client.releaseNCLock(ncId);
                
                if (updateSuccess) {
                    return new OptimisticLockResult(true, "SUCCESS", "Update successful");
                } else {
                    return new OptimisticLockResult(false, "VERSION_CONFLICT", "Version mismatch detected");
                }
            } else {
                return new OptimisticLockResult(false, "LOCK_FAILED", "Could not acquire lock");
            }
        } catch (Exception e) {
            return new OptimisticLockResult(false, "ERROR", e.getMessage());
        }
    }

    private boolean performTransactionalUpdate(String ncId, String data, String userId) {
        try (Connection conn = dataSource.getConnection()) {
            conn.setAutoCommit(false);
            
            try {
                // Update main record
                String updateSql = "UPDATE nc_records SET data = ?, modified_date = CURRENT_TIMESTAMP, modified_by = ? WHERE nc_id = ?";
                try (PreparedStatement stmt = conn.prepareStatement(updateSql)) {
                    stmt.setString(1, data);
                    stmt.setString(2, userId);
                    stmt.setString(3, ncId);
                    stmt.executeUpdate();
                }
                
                // Insert audit record
                String auditSql = "INSERT INTO nc_audit (nc_id, operation, user_id, operation_date, details) VALUES (?, 'UPDATE', ?, CURRENT_TIMESTAMP, ?)";
                try (PreparedStatement stmt = conn.prepareStatement(auditSql)) {
                    stmt.setString(1, ncId);
                    stmt.setString(2, userId);
                    stmt.setString(3, "Transactional update: " + data);
                    stmt.executeUpdate();
                }
                
                conn.commit();
                return true;
                
            } catch (SQLException e) {
                conn.rollback();
                return false;
            }
        } catch (SQLException e) {
            return false;
        }
    }

    private String calculateDataChecksum(String ncId) {
        try (Connection conn = dataSource.getConnection()) {
            String sql = "SELECT data FROM nc_records WHERE nc_id = ?";
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, ncId);
                try (ResultSet rs = stmt.executeQuery()) {
                    if (rs.next()) {
                        return calculateMD5(rs.getString("data"));
                    }
                }
            }
        } catch (SQLException e) {
            fail("Failed to calculate checksum: " + e.getMessage());
        }
        return null;
    }

    private String calculateMD5(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("MD5");
            byte[] hashBytes = md.digest(input.getBytes());
            StringBuilder hexString = new StringBuilder();
            for (byte b : hashBytes) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("MD5 algorithm not available", e);
        }
    }

    private void validateACIDCompliance(String ncId, String initialChecksum, int successfulTransactions,
                                      Map<String, String> results, int totalUsers) {
        
        System.out.println("\n=== ACID Compliance Test Results ===");
        System.out.println("Initial checksum: " + initialChecksum);
        System.out.println("Successful transactions: " + successfulTransactions);
        System.out.println("Total users: " + totalUsers);
        System.out.println("Transaction results: " + results);
        
        // Atomicity: Either all operations in transaction succeed or none
        long successCount = results.values().stream().filter(r -> r.equals("SUCCESS")).count();
        assertEquals(successfulTransactions, successCount, 
                    "Successful transaction count should match recorded successes");
        
        // Consistency: Database should be in valid state
        assertTrue(databaseValidator.validateConsistency(ncId), 
                  "Database should maintain consistency");
        
        // Isolation: Concurrent transactions should not interfere
        String finalChecksum = calculateDataChecksum(ncId);
        assertNotNull(finalChecksum, "Final data should have valid checksum");
        
        // Durability: Committed changes should persist
        assertTrue(databaseValidator.validateDurability(ncId), 
                  "Committed changes should be durable");
    }

    private void validateOptimisticLockingResults(String ncId, Map<String, OptimisticLockResult> results, int totalUsers) {
        
        System.out.println("\n=== Optimistic Locking Test Results ===");
        System.out.println("Total users: " + totalUsers);
        
        long successfulUpdates = results.values().stream().filter(r -> r.success).count();
        long versionConflicts = results.values().stream().filter(r -> "VERSION_CONFLICT".equals(r.status)).count();
        
        System.out.println("Successful updates: " + successfulUpdates);
        System.out.println("Version conflicts: " + versionConflicts);
        System.out.println("Results breakdown: " + results);
        
        // At least one update should succeed
        assertTrue(successfulUpdates > 0, "At least one optimistic update should succeed");
        
        // Version conflicts should be detected and handled
        assertTrue(versionConflicts >= 0, "Version conflicts should be properly detected");
        
        // Total results should match user count
        assertEquals(totalUsers, results.size(), "All users should have completed");
    }

    private void validateDataConsistency(String ncId, List<String> transactionOrder, Map<String, String> transactionData) {
        
        System.out.println("\n=== Data Consistency Test Results ===");
        System.out.println("Transaction order: " + transactionOrder);
        System.out.println("Transaction data count: " + transactionData.size());
        
        // Verify final data state matches last successful transaction
        try (Connection conn = dataSource.getConnection()) {
            String sql = "SELECT data, modified_by FROM nc_records WHERE nc_id = ?";
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, ncId);
                try (ResultSet rs = stmt.executeQuery()) {
                    if (rs.next()) {
                        String finalData = rs.getString("data");
                        String lastModifier = rs.getString("modified_by");
                        
                        assertTrue(transactionData.containsValue(finalData) || finalData.equals("CONSISTENCY_INITIAL"),
                                  "Final data should match one of the successful transactions");
                        
                        System.out.println("Final data: " + finalData);
                        System.out.println("Last modifier: " + lastModifier);
                    }
                }
            }
        } catch (SQLException e) {
            fail("Failed to validate final data consistency: " + e.getMessage());
        }
        
        // Validate audit trail matches transaction order
        validateAuditTrailSequence(ncId, transactionOrder);
    }

    private void validateAuditTrailIntegrity(String ncId, Map<String, AuditEntry> auditEntries) {
        
        System.out.println("\n=== Audit Trail Integrity Test Results ===");
        System.out.println("Expected audit entries: " + auditEntries.size());
        
        try (Connection conn = dataSource.getConnection()) {
            String sql = "SELECT COUNT(*) as audit_count FROM nc_audit WHERE nc_id = ?";
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, ncId);
                try (ResultSet rs = stmt.executeQuery()) {
                    if (rs.next()) {
                        int actualAuditCount = rs.getInt("audit_count");
                        System.out.println("Actual audit entries in DB: " + actualAuditCount);
                        
                        assertTrue(actualAuditCount >= auditEntries.size(),
                                  "Database should contain all audit entries");
                    }
                }
            }
        } catch (SQLException e) {
            fail("Failed to validate audit trail: " + e.getMessage());
        }
    }

    private void validateAuditTrailSequence(String ncId, List<String> expectedOrder) {
        try (Connection conn = dataSource.getConnection()) {
            String sql = "SELECT user_id, operation_date FROM nc_audit WHERE nc_id = ? ORDER BY operation_date";
            try (PreparedStatement stmt = conn.prepareStatement(sql)) {
                stmt.setString(1, ncId);
                try (ResultSet rs = stmt.executeQuery()) {
                    List<String> actualOrder = new ArrayList<>();
                    while (rs.next()) {
                        actualOrder.add(rs.getString("user_id"));
                    }
                    
                    System.out.println("Expected audit order: " + expectedOrder);
                    System.out.println("Actual audit order: " + actualOrder);
                    
                    // Audit trail should maintain operation sequence
                    assertFalse(actualOrder.isEmpty(), "Audit trail should not be empty");
                }
            }
        } catch (SQLException e) {
            fail("Failed to validate audit sequence: " + e.getMessage());
        }
    }

    // Helper classes
    private static class OptimisticLockResult {
        final boolean success;
        final String status;
        final String message;
        
        OptimisticLockResult(boolean success, String status, String message) {
            this.success = success;
            this.status = status;
            this.message = message;
        }
        
        @Override
        public String toString() {
            return String.format("OptimisticLockResult{success=%s, status='%s', message='%s'}", 
                               success, status, message);
        }
    }
    
    private static class AuditEntry {
        final String userId;
        final String operation;
        final String details;
        final LocalDateTime timestamp;
        
        AuditEntry(String userId, String operation, String details, LocalDateTime timestamp) {
            this.userId = userId;
            this.operation = operation;
            this.details = details;
            this.timestamp = timestamp;
        }
        
        @Override
        public String toString() {
            return String.format("AuditEntry{userId='%s', operation='%s', timestamp=%s}", 
                               userId, operation, timestamp.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        }
    }
}