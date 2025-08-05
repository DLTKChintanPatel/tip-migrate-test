package com.tiptech.tipqadatamodel.integration;

import com.tiptech.tipqadatamodel.dao.GtReportsDAO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;

import org.junit.Test;
import org.junit.Before;
import org.junit.After;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.transaction.annotation.Transactional;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import java.util.ArrayList;
import java.util.concurrent.TimeUnit;

import static org.junit.Assert.*;

/**
 * Performance-focused integration tests for Inspector Remarks functionality
 * 
 * Focus Areas:
 * - Database query performance with GT_MEMO_TEXT JOIN
 * - Memory usage with large inspector remarks content
 * - Concurrent access patterns
 * - Large dataset processing
 * 
 * @author Agent 5 - Integration Testing Specialist
 */
@RunWith(SpringJUnit4ClassRunner.class)
@ContextConfiguration(locations = {"classpath:tipQADataModelContext.xml"})
@Transactional
public class InspectorRemarksPerformanceTest {

    @Autowired
    private GtReportsDAO gtReportsDAO;
    
    @Autowired
    private DataSource dataSource;
    
    private static final String TEST_BUSINESS_UNIT = "PERF_TEST";
    private static final int PERFORMANCE_SAMPLE_SIZE = 100;
    private static final int LARGE_CONTENT_SIZE = 10000; // 10KB of text
    
    @Before
    public void setUp() throws SQLException {
        setupPerformanceTestData();
    }
    
    @After
    public void tearDown() throws SQLException {
        cleanupPerformanceTestData();
    }
    
    /**
     * Test query performance impact of adding GT_MEMO_TEXT JOIN
     * Ensures the new JOIN doesn't significantly degrade query performance
     */
    @Test
    public void testQueryPerformanceWithMemoTextJoin() throws Exception {
        System.out.println("🚀 Performance Test: Query performance with GT_MEMO_TEXT JOIN");
        
        List<Long> executionTimes = new ArrayList<>();
        GtCertificationLetterDTO request = createPerformanceTestRequest(1L);
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        // Warm up the JVM and database connections
        for (int i = 0; i < 10; i++) {
            gtReportsDAO.certificationLetter(request, businessUnitList);
        }
        
        // Measure actual performance
        for (int i = 0; i < PERFORMANCE_SAMPLE_SIZE; i++) {
            long startTime = System.nanoTime();
            CertificationLetterDTO result = gtReportsDAO.certificationLetter(request, businessUnitList);
            long endTime = System.nanoTime();
            
            executionTimes.add(endTime - startTime);
            assertNotNull("Result should not be null", result);
        }
        
        // Calculate statistics
        long totalTime = executionTimes.stream().mapToLong(Long::longValue).sum();
        long averageTime = totalTime / executionTimes.size();
        long maxTime = executionTimes.stream().mapToLong(Long::longValue).max().orElse(0);
        long minTime = executionTimes.stream().mapToLong(Long::longValue).min().orElse(0);
        
        // Convert to milliseconds for readability
        double avgMs = averageTime / 1_000_000.0;
        double maxMs = maxTime / 1_000_000.0;
        double minMs = minTime / 1_000_000.0;
        
        // Performance assertions (adjust thresholds based on environment)
        assertTrue("Average query time should be under 50ms", avgMs < 50.0);
        assertTrue("Maximum query time should be under 200ms", maxMs < 200.0);
        
        System.out.println("   Average query time: " + String.format("%.2f", avgMs) + "ms");
        System.out.println("   Min query time: " + String.format("%.2f", minMs) + "ms");
        System.out.println("   Max query time: " + String.format("%.2f", maxMs) + "ms");
        System.out.println("   Sample size: " + PERFORMANCE_SAMPLE_SIZE);
        System.out.println("✅ Query performance test PASSED");
    }
    
    /**
     * Test memory usage with large inspector remarks content
     * Ensures large memo text doesn't cause memory issues
     */
    @Test
    public void testMemoryUsageWithLargeInspectorRemarks() throws Exception {
        System.out.println("🚀 Performance Test: Memory usage with large inspector remarks");
        
        // Generate large inspector remarks content
        StringBuilder largeContent = new StringBuilder();
        String baseContent = "<p>This is a large inspector remarks entry with detailed calibration notes, observations, and technical specifications. ";
        for (int i = 0; i < LARGE_CONTENT_SIZE / baseContent.length(); i++) {
            largeContent.append(baseContent).append("Entry #").append(i + 1).append(". ");
        }
        largeContent.append("</p>");
        
        Long testGtsn = 1001L;
        Long testMtsn = 1001L;
        
        // Insert large inspector remarks
        insertLargeInspectorRemarks(testMtsn, largeContent.toString());
        
        // Measure memory before
        Runtime runtime = Runtime.getRuntime();
        long memoryBefore = runtime.totalMemory() - runtime.freeMemory();
        
        // Execute query
        GtCertificationLetterDTO request = createPerformanceTestRequest(testGtsn);
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        CertificationLetterDTO result = gtReportsDAO.certificationLetter(request, businessUnitList);
        
        // Measure memory after
        long memoryAfter = runtime.totalMemory() - runtime.freeMemory();
        long memoryUsed = memoryAfter - memoryBefore;
        
        // Verify result
        assertNotNull("Result should not be null", result);
        assertNotNull("Inspector remarks should not be null", result.getInspectorRemarks());
        assertTrue("Inspector remarks should contain large content", 
                   result.getInspectorRemarks().length() > LARGE_CONTENT_SIZE * 0.8);
        
        // Memory usage should be reasonable (under 50MB for this test)
        double memoryUsedMB = memoryUsed / (1024.0 * 1024.0);
        assertTrue("Memory usage should be under 50MB", memoryUsedMB < 50.0);
        
        System.out.println("   Large content size: " + largeContent.length() + " characters");
        System.out.println("   Memory used: " + String.format("%.2f", memoryUsedMB) + " MB");
        System.out.println("✅ Memory usage test PASSED");
    }
    
    /**
     * Test concurrent access to inspector remarks data
     * Ensures thread safety and performance under concurrent load
     */
    @Test
    public void testConcurrentAccessPerformance() throws Exception {
        System.out.println("🚀 Performance Test: Concurrent access to inspector remarks");
        
        final int threadCount = 10;
        final int requestsPerThread = 10;
        final List<Exception> exceptions = new ArrayList<>();
        final List<Long> executionTimes = new ArrayList<>();
        
        // Create test requests for different GTSNs
        List<GtCertificationLetterDTO> requests = new ArrayList<>();
        for (int i = 1; i <= threadCount; i++) {
            requests.add(createPerformanceTestRequest((long) i));
        }
        
        // Create and start threads
        List<Thread> threads = new ArrayList<>();
        long testStartTime = System.currentTimeMillis();
        
        for (int t = 0; t < threadCount; t++) {
            final int threadIndex = t;
            Thread thread = new Thread(() -> {
                try {
                    List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
                    
                    for (int r = 0; r < requestsPerThread; r++) {
                        long requestStart = System.nanoTime();
                        CertificationLetterDTO result = gtReportsDAO.certificationLetter(
                            requests.get(threadIndex), businessUnitList);
                        long requestEnd = System.nanoTime();
                        
                        synchronized (executionTimes) {
                            executionTimes.add(requestEnd - requestStart);
                        }
                        
                        if (result == null) {
                            throw new RuntimeException("Null result in thread " + threadIndex);
                        }
                    }
                } catch (Exception e) {
                    synchronized (exceptions) {
                        exceptions.add(e);
                    }
                }
            });
            
            threads.add(thread);
            thread.start();
        }
        
        // Wait for all threads to complete
        for (Thread thread : threads) {
            thread.join(TimeUnit.SECONDS.toMillis(30)); // 30 second timeout
        }
        
        long testEndTime = System.currentTimeMillis();
        
        // Verify no exceptions occurred
        if (!exceptions.isEmpty()) {
            fail("Concurrent execution failed with " + exceptions.size() + " exceptions: " + 
                 exceptions.get(0).getMessage());
        }
        
        // Calculate statistics
        long totalRequests = threadCount * requestsPerThread;
        long totalTestTime = testEndTime - testStartTime;
        double requestsPerSecond = (totalRequests * 1000.0) / totalTestTime;
        
        double avgRequestTime = executionTimes.stream()
            .mapToLong(Long::longValue)
            .average()
            .orElse(0.0) / 1_000_000.0; // Convert to milliseconds
        
        // Performance assertions
        assertTrue("Should handle at least 10 requests per second", requestsPerSecond >= 10.0);
        assertTrue("Average request time should be under 100ms", avgRequestTime < 100.0);
        
        System.out.println("   Total requests: " + totalRequests);
        System.out.println("   Total time: " + totalTestTime + "ms");
        System.out.println("   Requests per second: " + String.format("%.2f", requestsPerSecond));
        System.out.println("   Average request time: " + String.format("%.2f", avgRequestTime) + "ms");
        System.out.println("✅ Concurrent access test PASSED");
    }
    
    /**
     * Test bulk processing performance
     * Ensures the system can handle processing multiple certificates efficiently
     */
    @Test
    public void testBulkProcessingPerformance() throws Exception {
        System.out.println("🚀 Performance Test: Bulk processing of certificates with inspector remarks");
        
        final int bulkSize = 50;
        List<GtCertificationLetterDTO> requests = new ArrayList<>();
        List<String> businessUnitList = Arrays.asList(TEST_BUSINESS_UNIT);
        
        // Create bulk requests
        for (int i = 1; i <= bulkSize; i++) {
            requests.add(createPerformanceTestRequest((long) i));
        }
        
        // Measure bulk processing time
        long startTime = System.currentTimeMillis();
        List<CertificationLetterDTO> results = new ArrayList<>();
        
        for (GtCertificationLetterDTO request : requests) {
            CertificationLetterDTO result = gtReportsDAO.certificationLetter(request, businessUnitList);
            results.add(result);
        }
        
        long endTime = System.currentTimeMillis();
        long totalTime = endTime - startTime;
        
        // Verify all results
        assertEquals("Should process all requests", bulkSize, results.size());
        for (CertificationLetterDTO result : results) {
            assertNotNull("Each result should not be null", result);
        }
        
        // Performance metrics
        double avgTimePerRequest = (double) totalTime / bulkSize;
        double requestsPerSecond = (bulkSize * 1000.0) / totalTime;
        
        // Performance assertions
        assertTrue("Average time per request should be under 100ms", avgTimePerRequest < 100.0);
        assertTrue("Should process at least 5 requests per second", requestsPerSecond >= 5.0);
        
        System.out.println("   Bulk size: " + bulkSize);
        System.out.println("   Total time: " + totalTime + "ms");
        System.out.println("   Average time per request: " + String.format("%.2f", avgTimePerRequest) + "ms");
        System.out.println("   Requests per second: " + String.format("%.2f", requestsPerSecond));
        System.out.println("✅ Bulk processing test PASSED");
    }
    
    /**
     * Database setup and utility methods for performance testing
     */
    
    private void setupPerformanceTestData() throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            // Create test data for performance testing (GTSNs 1-1000)
            for (int i = 1; i <= 1000; i++) {
                // GT_CAL_RECORD
                String insertCalRecord = "INSERT INTO GT_CAL_RECORD (GTSN, CAL_RECORD_MTSN, TOOL_NUM, CERTIFICATE_NUM, BUSINESS_UNIT, COMPLETE_DATE, TEMPERATURE, HUMIDITY, CAL_PASS_FAIL, CAL_ADJ_REQ, COMM_REF_NUM, FREQUENCY, NEXT_CAL_DATE, END_LOGINID) " +
                                       "SELECT ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 22, 45, 'PASS', 'N', ?, 12, CURRENT_TIMESTAMP + INTERVAL 1 YEAR, 'perftest' " +
                                       "WHERE NOT EXISTS (SELECT 1 FROM GT_CAL_RECORD WHERE GTSN = ?)";
                
                try (PreparedStatement ps = conn.prepareStatement(insertCalRecord)) {
                    ps.setLong(1, i);
                    ps.setLong(2, i);
                    ps.setString(3, "PERF_TOOL_" + String.format("%03d", i));
                    ps.setString(4, "PERF_CERT_" + String.format("%03d", i));
                    ps.setString(5, TEST_BUSINESS_UNIT);
                    ps.setString(6, "REF_" + String.format("%03d", i));
                    ps.setLong(7, i);
                    ps.executeUpdate();
                }
                
                // GT_MASTER
                String insertMaster = "INSERT INTO GT_MASTER (TOOL_NUM, BUSINESS_UNIT, MANUFACTURER, MODEL_NUM, MANUFACTURER_SN, TOOL_NUM_DESC, INV_REF_DOC, PO_NUMBER, CATEGORY, UNIT_OF_MEASURE, GTYPE, FREQUENCY, FREQUENCY_TYPE) " +
                                     "SELECT ?, ?, 'PERF_MFG', ?, ?, ?, ?, ?, 'PERF_CAT', 'MM', 'DFLT', 12, 'MONTHS' " +
                                     "WHERE NOT EXISTS (SELECT 1 FROM GT_MASTER WHERE TOOL_NUM = ? AND BUSINESS_UNIT = ?)";
                
                try (PreparedStatement ps = conn.prepareStatement(insertMaster)) {
                    String toolNum = "PERF_TOOL_" + String.format("%03d", i);
                    ps.setString(1, toolNum);
                    ps.setString(2, TEST_BUSINESS_UNIT);
                    ps.setString(3, "MODEL_" + i);
                    ps.setString(4, "SN_" + i);
                    ps.setString(5, "Performance Tool " + i);
                    ps.setString(6, "INV_" + i);
                    ps.setString(7, "PO_" + i);
                    ps.setString(8, toolNum);
                    ps.setString(9, TEST_BUSINESS_UNIT);
                    ps.executeUpdate();
                }
                
                // GT_MEMO_TEXT (for some records - simulate realistic distribution)
                if (i % 3 == 0) { // About 1/3 of records have inspector remarks
                    String memoText = "<p>Performance test inspector remarks for calibration #" + i + 
                                    ". Standard calibration completed successfully with all measurements within specification. " +
                                    "No adjustments required. Equipment performed as expected.</p>";
                    
                    String insertMemo = "INSERT INTO GT_MEMO_TEXT (MTSN, MEMO_TEXT, BUSINESS_UNIT) " +
                                       "SELECT ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM GT_MEMO_TEXT WHERE MTSN = ?)";
                    
                    try (PreparedStatement ps = conn.prepareStatement(insertMemo)) {
                        ps.setLong(1, i);
                        ps.setString(2, memoText);
                        ps.setString(3, TEST_BUSINESS_UNIT);
                        ps.setLong(4, i);
                        ps.executeUpdate();
                    }
                }
            }
            
            // GT_TYPE
            String insertType = "INSERT INTO GT_TYPE (GTYPE, BUSINESS_UNIT, CERT_REPORT_MTSN) " +
                               "SELECT 'DFLT', ?, 0 " +
                               "WHERE NOT EXISTS (SELECT 1 FROM GT_TYPE WHERE GTYPE = 'DFLT' AND BUSINESS_UNIT = ?)";
            
            try (PreparedStatement ps = conn.prepareStatement(insertType)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.setString(2, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
        }
    }
    
    private void cleanupPerformanceTestData() throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            // Clean up in reverse order
            String deleteMemo = "DELETE FROM GT_MEMO_TEXT WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteMemo)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            String deleteCalRecord = "DELETE FROM GT_CAL_RECORD WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteCalRecord)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            String deleteMaster = "DELETE FROM GT_MASTER WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteMaster)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
            
            String deleteType = "DELETE FROM GT_TYPE WHERE BUSINESS_UNIT = ?";
            try (PreparedStatement ps = conn.prepareStatement(deleteType)) {
                ps.setString(1, TEST_BUSINESS_UNIT);
                ps.executeUpdate();
            }
        }
    }
    
    private void insertLargeInspectorRemarks(Long mtsn, String memoText) throws SQLException {
        try (Connection conn = dataSource.getConnection()) {
            String insertMemo = "INSERT INTO GT_MEMO_TEXT (MTSN, MEMO_TEXT, BUSINESS_UNIT) VALUES (?, ?, ?) " +
                               "ON DUPLICATE KEY UPDATE MEMO_TEXT = ?";
            
            try (PreparedStatement ps = conn.prepareStatement(insertMemo)) {
                ps.setLong(1, mtsn);
                ps.setString(2, memoText);
                ps.setString(3, TEST_BUSINESS_UNIT);
                ps.setString(4, memoText);
                ps.executeUpdate();
            }
        }
    }
    
    private GtCertificationLetterDTO createPerformanceTestRequest(Long gtsn) {
        GtCertificationLetterDTO request = new GtCertificationLetterDTO();
        request.setGtsn(gtsn);
        request.setBusinessUnit(TEST_BUSINESS_UNIT);
        request.setShowImage(false);
        return request;
    }
}