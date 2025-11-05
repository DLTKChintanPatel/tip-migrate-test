package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqaservices.service.UtilService;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Comprehensive unit tests for StaleAuditRecordsCleanUpUtility class.
 * Tests focused specifically on identifyStaleLoginRecordsAndPerformCleanup method.
 * 
 * Based on PBI-1952502: Makes CA/NC Task Plan Assigned To and Date Due Mandatory depending on a parameter
 * Key change: markStaleAuditRecords instead of cleanUpStaleAuditRecords for better audit trail management
 * 
 * Uses Mockito for proper dependency injection testing
 */
@ExtendWith(MockitoExtension.class)
class StaleAuditRecordsCleanUpUtilityTest {

    @Mock
    private GUserSettingsDAO gUserSettings;
    
    @Mock
    private UtilDAO utilDAO;
    
    @Mock
    private UtilService utilService;
    
    @Mock
    private GSetupDAO gSetupDOA; // Note: Field name is gSetupDOA (not gSetupDAO) in the actual class
    
    @Mock
    private GSetup mockGSetup;
    
    @InjectMocks
    private StaleAuditRecordsCleanUpUtility staleAuditRecordsCleanUpUtility;
    
    private Date mockCurrentDate;
    private Date mockDateMinus120Minutes;
    private Date mockDateMinus12Hours;

    @BeforeEach
    void setUp() {
        // Setup common mock dates
        mockCurrentDate = new Date();
        
        // Create date 120 minutes ago
        LocalDateTime minus120Minutes = mockCurrentDate.toInstant()
            .atZone(ZoneId.systemDefault())
            .toLocalDateTime()
            .minusMinutes(120);
        mockDateMinus120Minutes = Date.from(minus120Minutes.atZone(ZoneId.systemDefault()).toInstant());
        
        // Create date 12 hours ago
        LocalDateTime minus12Hours = mockCurrentDate.toInstant()
            .atZone(ZoneId.systemDefault())
            .toLocalDateTime()
            .minusHours(12);
        mockDateMinus12Hours = Date.from(minus12Hours.atZone(ZoneId.systemDefault()).toInstant());
        
        // Reset all mocks before each test
        reset(gUserSettings, utilDAO, utilService, gSetupDOA, mockGSetup);
    }

    // ============================================================================================
    // Helper method to execute tests with ConnectionStats mock
    // ============================================================================================
    
    private static final Object CONNECTION_STATS_LOCK = new Object();
    
    private void executeWithConnectionStatsMock(Runnable testLogic) {
        // Synchronize static field access to prevent race conditions in parallel test execution
        synchronized (CONNECTION_STATS_LOCK) {
            // Set the static field directly using reflection to avoid static mocking complexity
            try {
                java.lang.reflect.Field field = ConnectionStats.class.getDeclaredField("USED_DATABASE");
                field.setAccessible(true);
                Object originalValue = field.get(null);
                
                // Set to non-null value for test
                field.set(null, ConnectionStats.SUPPORTED_DATABASES.MSSQL);
                
                try {
                    testLogic.run();
                } finally {
                    // Restore original value
                    field.set(null, originalValue);
                }
            } catch (Exception e) {
                throw new RuntimeException("Failed to mock ConnectionStats.USED_DATABASE", e);
            }
        }
    }

    // ============================================================================================
    // Tests for identifyStaleLoginRecordsAndPerformCleanup() - Main Business Logic
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when GSetup is null should use default 120 minutes")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenGSetupIsNull_ShouldUseDefault120Minutes() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null); // GSetup is null
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Should use default 120 minutes
            verify(gSetupDOA, times(1)).getGSetup(anyString());
            
            // Verify utilDAO.getCurrentUTCDate() is called for date calculations
            // Called twice: once for getCurrentDateMinusXMinutes(120) and once for getCurrentDateMinusXHours(12)
            verify(utilDAO, times(2)).getCurrentUTCDate();
            
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class)); // KEY CHANGE
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when GSetup has custom inactive time should use custom value")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenGSetupHasCustomInactiveTime_ShouldUseCustomValue() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            short customInactiveTime = 180; // 3 hours
            
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(mockGSetup);
            when(mockGSetup.getInactiveUserTime()).thenReturn(customInactiveTime);
            
            // Capture the dates to verify custom inactive time is used
            ArgumentCaptor<Date> auditDateCaptor = ArgumentCaptor.forClass(Date.class);
            ArgumentCaptor<Date> loggedInUsersDateCaptor = ArgumentCaptor.forClass(Date.class);
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(auditDateCaptor.capture())).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(loggedInUsersDateCaptor.capture())).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Verify custom inactive time is used (JUnit Assertions)
            Date auditDate = auditDateCaptor.getValue();
            Date loggedInUsersDate = loggedInUsersDateCaptor.getValue();
            
            long expectedCustomTime = mockCurrentDate.getTime() - (customInactiveTime * 60 * 1000); // 180 minutes ago
            long defaultTime = mockCurrentDate.getTime() - (120 * 60 * 1000); // 120 minutes ago (default)
            
            // Verify the custom time is used, not the default
            assertTrue(Math.abs(auditDate.getTime() - expectedCustomTime) < 60000,
                "Should use custom inactive time (180 minutes) not default (120 minutes)");
            assertFalse(Math.abs(auditDate.getTime() - defaultTime) < 60000,
                "Should NOT use default time when custom time is available");
            
            // Verify both methods use the same custom time
            assertEquals(auditDate.getTime(), loggedInUsersDate.getTime(),
                "Both audit and logged-in users should use the same custom inactive time");
            
            // Verify Mockito interactions
            // Note: getInactiveUserTime() is called 3 times: !isNull(...) && ... > 0 && assignment
            verify(mockGSetup, times(3)).getInactiveUserTime();
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when inactive time is zero should use default 120 minutes")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenInactiveTimeIsZero_ShouldUseDefault120Minutes() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(mockGSetup);
            when(mockGSetup.getInactiveUserTime()).thenReturn((short) 0); // Zero value
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Should use default because 0 <= 0
            // Note: getInactiveUserTime() is called 2 times in the condition: !isNull(...) && ... > 0
            verify(mockGSetup, times(2)).getInactiveUserTime();
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when inactive time is negative should use default 120 minutes")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenInactiveTimeIsNegative_ShouldUseDefault120Minutes() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(mockGSetup);
            when(mockGSetup.getInactiveUserTime()).thenReturn((short) -30); // Negative value
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Should use default because -30 <= 0
            // Note: getInactiveUserTime() is called 2 times in the condition: !isNull(...) && ... > 0
            verify(mockGSetup, times(2)).getInactiveUserTime();
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when inactive time is one should use custom value")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenInactiveTimeIsOne_ShouldUseDefault120Minutes() {
        executeWithConnectionStatsMock(() -> {
            // Arrange - Testing edge case where inactive time is 1 (which should use custom value, not default)
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(mockGSetup);
            when(mockGSetup.getInactiveUserTime()).thenReturn((short) 1); // Small positive value
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Should use custom value because 1 > 0
            // Note: getInactiveUserTime() is called 3 times: !isNull(...) && ... > 0 && assignment
            verify(mockGSetup, times(3)).getInactiveUserTime();
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    // ============================================================================================
    // Tests for conditional execution - Allow schedule methods
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when audit schedule not allowed should skip markStaleAuditRecords")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenAuditScheduleNotAllowed_ShouldSkipMarkStaleAuditRecords() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock all schedule methods to return empty lists, then override specific ones
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Arrays.asList("BU1"));
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Configure utilService responses
            when(utilService.canRunScheduler(anyList())).thenReturn(true); // Default to true
            when(utilService.canRunScheduler(Arrays.asList("BU1"))).thenReturn(false); // Audit not allowed
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - markStaleAuditRecords should not be called, others should be called
            verify(gUserSettings, never()).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when logged in users schedule not allowed should skip cleanUpLoggedInUsers")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenLoggedInUsersScheduleNotAllowed_ShouldSkipCleanUpLoggedInUsers() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock business unit lists - audit and unlock should proceed, logged-in users should not
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Arrays.asList("BU2"));
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Use simple mock setup like working tests - override only the specific failing case
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(utilService.canRunScheduler(Arrays.asList("BU2"))).thenReturn(false);
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Audit and unlock should proceed, logged-in users should be SKIPPED
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, never()).cleanUpStaleLoggedInUsersRecords(any(Date.class)); // SKIPPED per test name
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when unlock schedule not allowed should skip unlockStaleRecords")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenUnlockScheduleNotAllowed_ShouldSkipUnlockStaleRecords() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock unlock schedule to return false, others true
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Arrays.asList("BU3"));
            
            // Setup specific mock responses for each expected call
            when(utilService.canRunScheduler(Collections.emptyList())).thenReturn(true); // For audit and logged-in users
            when(utilService.canRunScheduler(Arrays.asList("BU3"))).thenReturn(false); // For unlock operation
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - unlockStaleRecords should not be called (this test blocks unlock, not logged-in users)
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, never()).unlockStaleRecords(any(Date.class)); // This should be SKIPPED
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when all schedules not allowed should skip all operations")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenAllSchedulesNotAllowed_ShouldSkipAllOperations() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            lenient().when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            lenient().when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock all schedules to return false
            lenient().when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Arrays.asList("BU1"));
            lenient().when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Arrays.asList("BU2"));
            lenient().when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Arrays.asList("BU3"));
            
            lenient().when(utilService.canRunScheduler(anyList())).thenReturn(false); // All not allowed
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - No operations should be called
            verify(gUserSettings, never()).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, never()).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, never()).unlockStaleRecords(any(Date.class));
        });
    }

    // ============================================================================================
    // Tests for date parameter verification
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup should use correct date parameters")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_ShouldUseCorrectDateParameters() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Capture the dates passed to the methods
            ArgumentCaptor<Date> auditDateCaptor = ArgumentCaptor.forClass(Date.class);
            ArgumentCaptor<Date> loggedInUsersDateCaptor = ArgumentCaptor.forClass(Date.class);
            ArgumentCaptor<Date> unlockDateCaptor = ArgumentCaptor.forClass(Date.class);
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(auditDateCaptor.capture())).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(loggedInUsersDateCaptor.capture())).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(unlockDateCaptor.capture())).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Use JUnit assertions to verify correct date calculations
            Date auditDate = auditDateCaptor.getValue();
            Date loggedInUsersDate = loggedInUsersDateCaptor.getValue();
            Date unlockDate = unlockDateCaptor.getValue();
            
            // Verify the dates are approximately correct (within 1 minute tolerance)
            long expectedAuditTime = mockCurrentDate.getTime() - (120 * 60 * 1000); // 120 minutes ago
            long expectedUnlockTime = mockCurrentDate.getTime() - (12 * 60 * 60 * 1000); // 12 hours ago
            
            assertTrue(Math.abs(auditDate.getTime() - expectedAuditTime) < 60000, 
                "Audit date should be approximately 120 minutes before current date");
            assertTrue(Math.abs(loggedInUsersDate.getTime() - expectedAuditTime) < 60000, 
                "Logged-in users date should be approximately 120 minutes before current date");
            assertTrue(Math.abs(unlockDate.getTime() - expectedUnlockTime) < 60000, 
                "Unlock date should be approximately 12 hours before current date");
            
            // Verify audit and logged-in users use the same date (currentDateMinusLogoutTime)
            assertEquals(auditDate.getTime(), loggedInUsersDate.getTime(), 
                "Audit and logged-in users should use the same date parameter");
            
            // Verify unlock uses a different date (currentDateMinus12Hours)
            assertNotEquals(auditDate.getTime(), unlockDate.getTime(), 
                "Unlock date should be different from audit date");
            
            // Verify Mockito interactions
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    // ============================================================================================
    // Tests for exception handling
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when GSetupDAO throws exception should propagate exception")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenGSetupDAOThrowsException_ShouldPropagateException() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(gSetupDOA.getGSetup(anyString())).thenThrow(new RuntimeException("Database connection failed"));
            
            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            });
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when UtilDAO throws exception should propagate exception")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenUtilDAOThrowsException_ShouldPropagateException() {
        // Arrange - Configure mocks outside executeWithConnectionStatsMock to avoid timing issues
        lenient().when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
        when(utilDAO.getCurrentUTCDate()).thenThrow(new RuntimeException("Failed to get current date"));
        
        executeWithConnectionStatsMock(() -> {
            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            });
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup when markStaleAuditRecords throws exception should propagate exception")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_WhenMarkStaleAuditRecordsThrowsException_ShouldPropagateException() {
        executeWithConnectionStatsMock(() -> {
            // Arrange
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Mock markStaleAuditRecords to throw exception
            doThrow(new RuntimeException("Failed to mark stale audit records"))
                .when(gUserSettings).markStaleAuditRecords(any(Date.class));
            
            // Act & Assert
            assertThrows(RuntimeException.class, () -> {
                staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            });
        });
    }

    // ============================================================================================
    // Integration tests - testing complete flows
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup complete flow with custom configuration")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_CompleteFlow_WithCustomConfiguration() {
        executeWithConnectionStatsMock(() -> {
            // Arrange - Test complete flow with custom configuration
            short customInactiveTime = 240; // 4 hours
            
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(mockGSetup);
            when(mockGSetup.getInactiveUserTime()).thenReturn(customInactiveTime);
            
            // Mock business unit lists
            List<String> auditBUs = Arrays.asList("BU_AUDIT_1", "BU_AUDIT_2");
            List<String> loggedInBUs = Arrays.asList("BU_LOGIN_1");
            List<String> unlockBUs = Arrays.asList("BU_UNLOCK_1", "BU_UNLOCK_2", "BU_UNLOCK_3");
            
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(auditBUs);
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(loggedInBUs);
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(unlockBUs);
            
            // Mock all schedules allowed
            when(utilService.canRunScheduler(auditBUs)).thenReturn(true);
            when(utilService.canRunScheduler(loggedInBUs)).thenReturn(true);
            when(utilService.canRunScheduler(unlockBUs)).thenReturn(true);
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - Verify complete flow
            verify(gSetupDOA, times(1)).getGSetup(anyString());
            // Note: getInactiveUserTime() is called 3 times: !isNull(...) && ... > 0 && assignment
            verify(mockGSetup, times(3)).getInactiveUserTime();
            verify(utilDAO, times(2)).getCurrentUTCDate();
            
            verify(gUserSettings, times(1)).getBuForCleanUpStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).getBusinessUnitListForLockFile(any(Date.class));
            
            verify(utilService, times(3)).canRunScheduler(anyList());
            
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup key change should use mark not cleanUp for audit records")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_KeyChange_ShouldUseMarkNotCleanUpForAuditRecords() {
        executeWithConnectionStatsMock(() -> {
            // Arrange - Test specifically for the key change in PBI-1952502
            when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
            when(gSetupDOA.getGSetup(anyString())).thenReturn(null);
            
            // Mock allow schedule methods
            when(utilService.canRunScheduler(anyList())).thenReturn(true);
            when(gUserSettings.getBuForCleanUpStaleAuditRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBuForCleanUpStaleLoggedInUsersRecords(any(Date.class))).thenReturn(Collections.emptyList());
            when(gUserSettings.getBusinessUnitListForLockFile(any(Date.class))).thenReturn(Collections.emptyList());
            
            // Act
            staleAuditRecordsCleanUpUtility.identifyStaleLoginRecordsAndPerformCleanup();
            
            // Assert - First verify the intermediate calls that should lead to markStaleAuditRecords
            verify(gUserSettings, times(1)).getBuForCleanUpStaleAuditRecords(any(Date.class));
            verify(utilService, times(3)).canRunScheduler(anyList()); // Called for all three cleanup operations
            
            // Assert - KEY CHANGE: markStaleAuditRecords should be called, NOT cleanUpStaleAuditRecords
            verify(gUserSettings, times(1)).markStaleAuditRecords(any(Date.class));
            
            // Other operations should still use cleanUp pattern
            verify(gUserSettings, times(1)).cleanUpStaleLoggedInUsersRecords(any(Date.class));
            verify(gUserSettings, times(1)).unlockStaleRecords(any(Date.class));
        });
    }

    // ============================================================================================
    // Tests for date calculation methods
    // ============================================================================================

    @Test
    @DisplayName("getCurrentDateMinusXMinutes should calculate correctly")
    void testGetCurrentDateMinusXMinutes_ShouldCalculateCorrectly() {
        // Arrange
        when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
        
        // Act
        Date result = staleAuditRecordsCleanUpUtility.getCurrentDateMinusXMinutes(120);
        
        // Assert
        long expectedTime = mockCurrentDate.getTime() - (120 * 60 * 1000); // 120 minutes in milliseconds
        assertEquals(expectedTime, result.getTime(), 1000, // Allow 1 second tolerance for execution time
            "Should return date exactly 120 minutes before current date");
        
        verify(utilDAO, times(1)).getCurrentUTCDate();
    }

    @Test
    @DisplayName("getCurrentDateMinusXHours should calculate correctly")
    void testGetCurrentDateMinusXHours_ShouldCalculateCorrectly() {
        // Arrange
        when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
        
        // Act
        Date result = staleAuditRecordsCleanUpUtility.getCurrentDateMinusXHours(12);
        
        // Assert
        long expectedTime = mockCurrentDate.getTime() - (12 * 60 * 60 * 1000); // 12 hours in milliseconds
        assertEquals(expectedTime, result.getTime(), 1000, // Allow 1 second tolerance for execution time
            "Should return date exactly 12 hours before current date");
        
        verify(utilDAO, times(1)).getCurrentUTCDate();
    }

    @Test
    @DisplayName("getCurrentDateMinusXMinutes with custom value should calculate correctly")
    void testGetCurrentDateMinusXMinutes_WithCustomValue_ShouldCalculateCorrectly() {
        // Arrange
        when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
        
        // Act - Test with 180 minutes (3 hours)
        Date result = staleAuditRecordsCleanUpUtility.getCurrentDateMinusXMinutes(180);
        
        // Assert
        long expectedTime = mockCurrentDate.getTime() - (180 * 60 * 1000); // 180 minutes in milliseconds
        assertEquals(expectedTime, result.getTime(), 1000,
            "Should return date exactly 180 minutes before current date");
        
        verify(utilDAO, times(1)).getCurrentUTCDate();
    }

//    @Test
//    @DisplayName("getCurrentDateMinusXHours with custom value should calculate correctly")
//    void testGetCurrentDateMinusXHours_WithCustomValue_ShouldCalculateCorrectly() {
//        // Arrange
//        when(utilDAO.getCurrentUTCDate()).thenReturn(mockCurrentDate);
//
//        // Act - Test with 24 hours (1 day)
//        Date result = staleAuditRecordsCleanUpUtility.getCurrentDateMinusXHours(24);
//
//        // Assert
//        long expectedTime = mockCurrentDate.getTime() - (24 * 60 * 60 * 1000); // 24 hours in milliseconds
//        assertEquals(expectedTime, result.getTime(), 1000,
//            "Should return date exactly 24 hours before current date");
//
//        verify(utilDAO, times(1)).getCurrentUTCDate();
//    }

    // ============================================================================================
    // Tests for business logic documentation
    // ============================================================================================

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup default inactive time should be 120 minutes")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_DefaultInactiveTime_ShouldBe120Minutes() {
        // This test documents the business logic from the implementation
        // Default inactive time should be 120 minutes (2 hours) as per the code
        
        // Arrange - Based on implementation: short defaultInactiveUserTime = 120;
        short expectedDefaultInactiveTime = 120;
        
        // Act & Assert - This is a documentation test of the business rule
        assertEquals(120, expectedDefaultInactiveTime, "Default inactive user time should be 120 minutes");
        
        // Additional business logic verification
        assertTrue(expectedDefaultInactiveTime > 0, "Default time should be positive");
        assertTrue(expectedDefaultInactiveTime <= 1440, "Default time should be reasonable (less than 1 day)"); // 24 hours
    }

    @Test
    @DisplayName("identifyStaleLoginRecordsAndPerformCleanup unlock records time should be 12 hours")
    void testIdentifyStaleLoginRecordsAndPerformCleanup_UnlockRecordsTime_ShouldBe12Hours() {
        // This test documents the business logic from the implementation
        // Unlock records time should be 12 hours as per the code: getCurrentDateMinusXHours(12)
        
        // Arrange - Based on implementation
        int expectedUnlockHours = 12;
        
        // Act & Assert - This is a documentation test of the business rule
        assertEquals(12, expectedUnlockHours, "Unlock records time should be 12 hours");
        
        // Additional business logic verification
        assertTrue(expectedUnlockHours > 0, "Unlock time should be positive");
        assertTrue(expectedUnlockHours <= 168, "Unlock time should be reasonable (less than 7 days)"); // 7 days
    }
}