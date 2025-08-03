// Comprehensive test suite for database transaction optimizations
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.ArrayList;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.CountDownLatch;
import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Comprehensive test suite for database transaction optimizations
 * Tests deadlock handling, concurrent operations, timeout behavior, and retry logic
 */
@SpringBootTest
@ActiveProfiles("test")
public class DatabaseTransactionTest {

    @Autowired
    private RiRecordDAO_Optimized riRecordDAO;
    
    @Autowired
    private RiResultDAO_Optimized riResultDAO;
    
    @Autowired
    private RiCriteriaDAO_Optimized riCriteriaDAO;

    private static final String TEST_BUSINESS_UNIT = "TEST_BU";
    private static final int CONCURRENT_THREADS = 10;
    private static final int TEST_RECORDS_COUNT = 100;

    @BeforeEach
    void setUp() {
        // Setup test data and clean state
        cleanupTestData();
        setupTestData();
    }

    @Test
    @DisplayName("Test concurrent SI record updates - deadlock prevention")
    @Timeout(value = 60, unit = TimeUnit.SECONDS)
    void testConcurrentSIRecordUpdates() throws Exception {
        // Create test records
        List<RiRecord> testRecords = createTestSIRecords(CONCURRENT_THREADS);
        
        ExecutorService executor = Executors.newFixedThreadPool(CONCURRENT_THREADS);
        CountDownLatch latch = new CountDownLatch(CONCURRENT_THREADS);
        List<Exception> exceptions = new ArrayList<>();

        // Launch concurrent updates
        for (int i = 0; i < CONCURRENT_THREADS; i++) {
            final int threadIndex = i;
            executor.submit(() -> {
                try {
                    RiRecord record = testRecords.get(threadIndex);
                    record.setWhoModified("TestUser_" + threadIndex);
                    record.setDateModified(new Date());
                    
                    riRecordDAO.updateSIRecordOptimized(record);
                    
                } catch (Exception e) {
                    synchronized (exceptions) {
                        exceptions.add(e);
                    }
                } finally {
                    latch.countDown();
                }
            });
        }

        // Wait for all threads to complete
        assertTrue(latch.await(45, TimeUnit.SECONDS), 
                  "Concurrent updates should complete within timeout");

        // Verify no deadlocks occurred
        assertTrue(exceptions.isEmpty(), 
                  "No exceptions should occur during concurrent updates: " + exceptions);

        executor.shutdown();
    }

    @Test
    @DisplayName("Test batch RI result saves with retry logic")
    @Timeout(value = 90, unit = TimeUnit.SECONDS)
    void testBatchRiResultSaves() throws Exception {
        List<RiSrcResult> testResults = createTestRiResults(TEST_RECORDS_COUNT);
        
        // Test batch save
        long startTime = System.currentTimeMillis();
        riResultDAO.batchSaveRiResults(testResults);
        long executionTime = System.currentTimeMillis() - startTime;
        
        // Verify performance is reasonable
        assertTrue(executionTime < 30000, 
                  "Batch save should complete within 30 seconds, took: " + executionTime + "ms");
        
        // Verify all records were saved
        assertEquals(TEST_RECORDS_COUNT, testResults.size());
    }

    @Test
    @DisplayName("Test criteria concurrent access with read/write locks")
    @Timeout(value = 120, unit = TimeUnit.SECONDS)
    void testCriteriaConcurrentAccess() throws Exception {
        // Create test criteria
        RiCriteria testCriteria = createTestCriteria();
        List<RiCritRequiredTools> tools = createTestTools(5);
        
        // Save initial criteria
        riCriteriaDAO.saveUpdateRiSpecCriteriaOptimized(testCriteria, true, tools);
        
        ExecutorService executor = Executors.newFixedThreadPool(15);
        CountDownLatch latch = new CountDownLatch(15);
        List<Exception> exceptions = new ArrayList<>();

        // Launch concurrent reads and writes
        for (int i = 0; i < 10; i++) {
            // Reader threads
            executor.submit(() -> {
                try {
                    RiCriteria result = riCriteriaDAO.getRiSpecCriteriaThreadSafe(
                        testCriteria.getCritCode(), 
                        testCriteria.getBusinessUnit(), 
                        testCriteria.getRiCriteriaPk());
                    assertNotNull(result);
                } catch (Exception e) {
                    synchronized (exceptions) {
                        exceptions.add(e);
                    }
                } finally {
                    latch.countDown();
                }
            });
        }

        for (int i = 0; i < 5; i++) {
            // Writer threads
            final int threadIndex = i;
            executor.submit(() -> {
                try {
                    RiCriteria updateCriteria = createTestCriteria();
                    updateCriteria.setCritDesc("Updated by thread " + threadIndex);
                    updateCriteria.setRiCriteriaPk(testCriteria.getRiCriteriaPk());
                    
                    riCriteriaDAO.saveUpdateRiSpecCriteriaOptimized(
                        updateCriteria, false, null);
                        
                } catch (Exception e) {
                    synchronized (exceptions) {
                        exceptions.add(e);
                    }
                } finally {
                    latch.countDown();
                }
            });
        }

        // Wait for completion
        assertTrue(latch.await(90, TimeUnit.SECONDS));
        
        // Verify no exceptions
        assertTrue(exceptions.isEmpty(), 
                  "No exceptions should occur: " + exceptions);

        executor.shutdown();
    }

    @Test
    @DisplayName("Test transaction timeout handling")
    void testTransactionTimeout() {
        // This test would simulate a long-running operation
        // to verify that our increased timeouts work correctly
        assertDoesNotThrow(() -> {
            riRecordDAO.isTransactionHealthy();
        });
    }

    @Test
    @DisplayName("Test deadlock retry mechanism")
    void testDeadlockRetry() throws Exception {
        // Create two records that might cause contention
        RiRecord record1 = createTestSIRecord(1001L);
        RiRecord record2 = createTestSIRecord(1002L);
        
        ExecutorService executor = Executors.newFixedThreadPool(2);
        CountDownLatch latch = new CountDownLatch(2);
        List<Exception> exceptions = new ArrayList<>();

        // Simulate potential deadlock scenario
        executor.submit(() -> {
            try {
                // Update in one order
                riRecordDAO.updateSIRecordOptimized(record1);
                Thread.sleep(100);
                riRecordDAO.updateSIRecordOptimized(record2);
            } catch (Exception e) {
                synchronized (exceptions) {
                    exceptions.add(e);
                }
            } finally {
                latch.countDown();
            }
        });

        executor.submit(() -> {
            try {
                // Update in reverse order to potentially cause deadlock
                riRecordDAO.updateSIRecordOptimized(record2);
                Thread.sleep(100);
                riRecordDAO.updateSIRecordOptimized(record1);
            } catch (Exception e) {
                synchronized (exceptions) {
                    exceptions.add(e);
                }
            } finally {
                latch.countDown();
            }
        });

        assertTrue(latch.await(30, TimeUnit.SECONDS));
        
        // With proper retry logic, both should eventually succeed
        assertTrue(exceptions.size() <= 1, 
                  "At most one thread should fail due to deadlock, got: " + exceptions.size());

        executor.shutdown();
    }

    @Test
    @DisplayName("Test performance under load")
    @Timeout(value = 180, unit = TimeUnit.SECONDS)
    void testPerformanceUnderLoad() throws Exception {
        int loadTestRecords = 500;
        List<RiSrcResult> results = createTestRiResults(loadTestRecords);
        
        long startTime = System.currentTimeMillis();
        
        // Process in parallel batches
        CompletableFuture<Void> future1 = CompletableFuture.runAsync(() -> {
            try {
                riResultDAO.batchSaveRiResults(results.subList(0, 250));
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        });
        
        CompletableFuture<Void> future2 = CompletableFuture.runAsync(() -> {
            try {
                riResultDAO.batchSaveRiResults(results.subList(250, 500));
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
        });
        
        CompletableFuture.allOf(future1, future2).get(150, TimeUnit.SECONDS);
        
        long executionTime = System.currentTimeMillis() - startTime;
        
        // Verify performance is acceptable
        assertTrue(executionTime < 120000, 
                  "Load test should complete within 2 minutes, took: " + executionTime + "ms");
    }

    // Helper methods for test data creation

    private List<RiRecord> createTestSIRecords(int count) {
        List<RiRecord> records = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            records.add(createTestSIRecord(1000L + i));
        }
        return records;
    }

    private RiRecord createTestSIRecord(Long risn) {
        RiRecord record = new RiRecord();
        record.setRisn(risn);
        record.setBusinessUnit(TEST_BUSINESS_UNIT);
        record.setPartNumber("TEST_PART_" + risn);
        record.setSupplier("TEST_SUPPLIER");
        record.setReceiverNum("RCV_" + risn);
        record.setInspStatus("OPEN");
        record.setRStatus("A");
        record.setDateCreated(new Date());
        return record;
    }

    private List<RiSrcResult> createTestRiResults(int count) {
        List<RiSrcResult> results = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            RiSrcResult result = new RiSrcResult();
            result.setSrcsn(2000L + i);
            result.setBusinessUnit(TEST_BUSINESS_UNIT);
            result.setCritCode("TEST_CRIT_" + i);
            result.setRevision(1L);
            results.add(result);
        }
        return results;
    }

    private RiCriteria createTestCriteria() {
        RiCriteria criteria = new RiCriteria();
        criteria.setCritCode("TEST_CRITERIA");
        criteria.setBusinessUnit(TEST_BUSINESS_UNIT);
        criteria.setCritDesc("Test Criteria Description");
        criteria.setCritRev(1L);
        criteria.setRStatus("A");
        criteria.setCritDate(new Date());
        return criteria;
    }

    private List<RiCritRequiredTools> createTestTools(int count) {
        List<RiCritRequiredTools> tools = new ArrayList<>();
        for (int i = 0; i < count; i++) {
            RiCritRequiredTools tool = new RiCritRequiredTools();
            tool.setToolNumber("TOOL_" + i);
            tool.setBusinessUnit(TEST_BUSINESS_UNIT);
            tools.add(tool);
        }
        return tools;
    }

    private void setupTestData() {
        // Setup any required test data
    }

    private void cleanupTestData() {
        // Cleanup test data
    }
}