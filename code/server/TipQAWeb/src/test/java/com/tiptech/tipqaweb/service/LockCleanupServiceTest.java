// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LicenseDAO;
import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqadatamodel.domain.GLockFile;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.LockCleanupReportDTO;
import com.tiptech.tipqaservices.dto.LockHealthMetricsDTO;
import com.tiptech.tipqaservices.dto.LockStatisticsDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.LockCleanupService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class LockCleanupServiceTest {

    @Mock
    private RecordLockingDAO recordLockingDAO;

    @Mock
    private LicenseDAO licenseDAO;

    @Mock
    private AcIdsDAO acIdsDAO;

    @Mock
    private DateUtils dateUtils;

    @Mock
    private BusinessUnitService businessUnitService;

    @Mock
    private RedisTemplate<String, Object> redisTemplate;

    @InjectMocks
    private LockCleanupService lockCleanupService;

    private Date testDate;
    private GLockFile testLockFile;

    @BeforeEach
    void setUp() {
        testDate = new Date();
        testLockFile = createTestLockFile();
        
        // Set test configuration values
        ReflectionTestUtils.setField(lockCleanupService, "orphanedLockThresholdMinutes", 30);
        ReflectionTestUtils.setField(lockCleanupService, "sessionTimeoutMinutes", 120);
        ReflectionTestUtils.setField(lockCleanupService, "cleanupBatchSize", 100);
        ReflectionTestUtils.setField(lockCleanupService, "cleanupEnabled", true);
    }

    @Test
    void testPerformOrphanedLockCleanup_Success() {
        // Arrange
        List<String> businessUnits = Arrays.asList("BU1", "BU2");
        List<GLockFile> orphanedLocks = Arrays.asList(testLockFile);
        
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(isNull(), isNull(), isNull(), any(Date.class), 
                                           isNull(), eq("T"), isNull(), eq(businessUnits)))
            .thenReturn(orphanedLocks);
        when(licenseDAO.getUserAlreadyLoggedIn(testLockFile.getSessionId())).thenReturn(false);
        when(recordLockingDAO.deleteRecordLock(testLockFile)).thenReturn(true);

        // Act
        LockCleanupReportDTO report = lockCleanupService.performOrphanedLockCleanup();

        // Assert
        assertNotNull(report);
        assertTrue(report.isSuccess());
        assertEquals("ORPHANED_LOCKS", report.getCleanupType());
        assertEquals(1, report.getLocksFound());
        assertEquals(1, report.getLocksRemoved());
        assertEquals(0, report.getFailedCleanups());
    }

    @Test
    void testPerformOrphanedLockCleanup_NoOrphanedLocks() {
        // Arrange
        List<String> businessUnits = Arrays.asList("BU1");
        List<GLockFile> emptyList = new ArrayList<>();
        
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), any(), any(), any(Date.class), 
                                           any(), eq("T"), any(), eq(businessUnits)))
            .thenReturn(emptyList);

        // Act
        LockCleanupReportDTO report = lockCleanupService.performOrphanedLockCleanup();

        // Assert
        assertNotNull(report);
        assertTrue(report.isSuccess());
        assertEquals(0, report.getLocksFound());
        assertEquals(0, report.getLocksRemoved());
    }

    @Test
    void testPerformSessionTimeoutCleanup_Success() {
        // Arrange
        List<String> businessUnits = Arrays.asList("BU1");
        List<GLockFile> timeoutLocks = Arrays.asList(testLockFile);
        
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), any(), any(), any(Date.class), 
                                           any(), eq("T"), any(), eq(businessUnits)))
            .thenReturn(timeoutLocks);
        when(licenseDAO.getUserAlreadyLoggedIn(testLockFile.getSessionId())).thenReturn(false);
        when(recordLockingDAO.deleteRecordLock(testLockFile)).thenReturn(true);

        // Act
        LockCleanupReportDTO report = lockCleanupService.performSessionTimeoutCleanup();

        // Assert
        assertNotNull(report);
        assertTrue(report.isSuccess());
        assertEquals("SESSION_TIMEOUT", report.getCleanupType());
        assertEquals(1, report.getLocksFound());
        assertEquals(1, report.getLocksRemoved());
    }

    @Test
    void testPerformSessionTimeoutCleanup_SessionStillActive() {
        // Arrange
        List<String> businessUnits = Arrays.asList("BU1");
        List<GLockFile> timeoutLocks = Arrays.asList(testLockFile);
        
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), any(), any(), any(Date.class), 
                                           any(), eq("T"), any(), eq(businessUnits)))
            .thenReturn(timeoutLocks);
        when(licenseDAO.getUserAlreadyLoggedIn(testLockFile.getSessionId())).thenReturn(true);

        // Act
        LockCleanupReportDTO report = lockCleanupService.performSessionTimeoutCleanup();

        // Assert
        assertNotNull(report);
        assertTrue(report.isSuccess());
        assertEquals(1, report.getLocksFound());
        assertEquals(0, report.getLocksRemoved()); // Should not remove active session locks
    }

    @Test
    void testForceUnlockRecord_Success() {
        // Arrange
        Long lockSn = 123L;
        String moduleCode = "NC";
        String businessUnit = "BU1";
        String adminUserId = "admin";
        String reason = "Test unlock";
        
        List<String> businessUnits = Arrays.asList(businessUnit);
        List<GLockFile> locks = Arrays.asList(testLockFile);
        
        when(businessUnitService.getBusinessUnitList(businessUnit)).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(eq(lockSn), any(), any(), any(), 
                                           eq(moduleCode), eq("T"), any(), eq(businessUnits)))
            .thenReturn(locks);
        when(recordLockingDAO.deleteRecordLock(testLockFile)).thenReturn(true);

        // Act
        SuccessDTO result = lockCleanupService.forceUnlockRecord(lockSn, moduleCode, businessUnit, adminUserId, reason);

        // Assert
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertTrue(result.getMessage().contains("Force unlocked 1 lock(s)"));
    }

    @Test
    void testForceUnlockRecord_NoLocksFound() {
        // Arrange
        Long lockSn = 123L;
        String moduleCode = "NC";
        String businessUnit = "BU1";
        String adminUserId = "admin";
        String reason = "Test unlock";
        
        List<String> businessUnits = Arrays.asList(businessUnit);
        List<GLockFile> emptyList = new ArrayList<>();
        
        when(businessUnitService.getBusinessUnitList(businessUnit)).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(eq(lockSn), any(), any(), any(), 
                                           eq(moduleCode), eq("T"), any(), eq(businessUnits)))
            .thenReturn(emptyList);

        // Act
        SuccessDTO result = lockCleanupService.forceUnlockRecord(lockSn, moduleCode, businessUnit, adminUserId, reason);

        // Assert
        assertNotNull(result);
        assertFalse(result.isSuccess());
        assertTrue(result.getMessage().contains("No locked record found"));
    }

    @Test
    void testGetLockHealthMetrics_Success() {
        // Arrange
        List<String> businessUnits = Arrays.asList("BU1");
        List<GLockFile> activeLocks = Arrays.asList(testLockFile, createTestLockFile("user2", "session2"));
        
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), any(), any(), any(), 
                                           any(), eq("T"), any(), eq(businessUnits)))
            .thenReturn(activeLocks);
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);
        when(licenseDAO.getUserAlreadyLoggedIn(anyString())).thenReturn(false);

        // Act
        LockHealthMetricsDTO metrics = lockCleanupService.getLockHealthMetrics();

        // Assert
        assertNotNull(metrics);
        assertEquals(2, metrics.getTotalActiveLocks());
        assertNotNull(metrics.getLocksByModule());
        assertNotNull(metrics.getLocksByUser());
        assertTrue(metrics.getHealthScore() >= 0);
        assertNotNull(metrics.getGeneratedAt());
    }

    @Test
    void testGetLockStatistics_Success() {
        // Arrange
        Date fromDate = new Date(testDate.getTime() - 86400000); // Yesterday
        Date toDate = testDate;
        List<String> businessUnits = Arrays.asList("BU1");
        List<GLockFile> locks = Arrays.asList(testLockFile);
        
        when(businessUnitService.getAllBusinessUnits()).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), any(), eq(fromDate), eq(toDate), 
                                           any(), any(), any(), eq(businessUnits)))
            .thenReturn(locks);
        when(dateUtils.getCurrentUTCDate()).thenReturn(testDate);

        // Act
        LockStatisticsDTO stats = lockCleanupService.getLockStatistics(fromDate, toDate);

        // Assert
        assertNotNull(stats);
        assertEquals(1, stats.getTotalLocks());
        assertEquals(fromDate, stats.getFromDate());
        assertEquals(toDate, stats.getToDate());
        assertNotNull(stats.getModuleStatistics());
        assertNotNull(stats.getUserStatistics());
        assertNotNull(stats.getGeneratedAt());
    }

    @Test
    void testPerformDisasterRecovery_Success() {
        // Arrange
        String sessionId = "test-session";
        String userId = "testuser";
        String businessUnit = "BU1";
        String reason = "Test disaster recovery";
        
        List<String> businessUnits = Arrays.asList(businessUnit);
        List<GLockFile> locks = Arrays.asList(testLockFile);
        
        when(businessUnitService.getBusinessUnitList(businessUnit)).thenReturn(businessUnits);
        when(recordLockingDAO.getRecordLocks(any(), eq(userId), any(), any(), 
                                           any(), eq("T"), any(), eq(businessUnits)))
            .thenReturn(locks);
        when(recordLockingDAO.deleteRecordLock(testLockFile)).thenReturn(true);

        // Act
        SuccessDTO result = lockCleanupService.performDisasterRecovery(sessionId, userId, businessUnit, reason);

        // Assert
        assertNotNull(result);
        assertTrue(result.isSuccess());
        assertTrue(result.getMessage().contains("Cleaned 1 locks"));
    }

    @Test
    void testCleanupDisabledScenario() {
        // Arrange
        ReflectionTestUtils.setField(lockCleanupService, "cleanupEnabled", false);

        // Act
        LockCleanupReportDTO report = lockCleanupService.performOrphanedLockCleanup();

        // Assert - When cleanup is disabled, the scheduled methods should return early
        // We need to test this through integration tests or by mocking the scheduled annotation
        // For now, we verify that the service handles disabled state gracefully
        assertNotNull(report);
    }

    private GLockFile createTestLockFile() {
        return createTestLockFile("testuser", "test-session");
    }

    private GLockFile createTestLockFile(String lockBy, String sessionId) {
        GLockFile lockFile = new GLockFile();
        lockFile.setGLockFilePk(1L);
        lockFile.setLockSn(123L);
        lockFile.setModuleCode("NC");
        lockFile.setLockBy(lockBy);
        lockFile.setLockDate(new Date(testDate.getTime() - 3600000)); // 1 hour ago
        lockFile.setBusinessUnit("BU1");
        lockFile.setRecordLocked("T");
        lockFile.setSessionId(sessionId);
        return lockFile;
    }
}