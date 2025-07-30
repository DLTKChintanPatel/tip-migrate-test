package com.tiptech.tipqaservices;

import com.tiptech.tipqadatamodel.GLockRecord;
import com.tiptech.tipqadatamodel.GLockRecordDAO;
import com.tiptech.tipqadatamodel.GLockRecordHistDAO;
import com.tiptech.tipqaservices.dto.LockRequestDTO;
import com.tiptech.tipqaservices.dto.LockResponseDTO;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.MockitoJUnitRunner;

import java.util.Date;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for LockManagementService
 * Tests core lock management functionality and edge cases
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
@RunWith(MockitoJUnitRunner.class)
public class LockManagementServiceTest {
    
    @Mock
    private GLockRecordDAO lockRecordDAO;
    
    @Mock
    private GLockRecordHistDAO lockHistoryDAO;
    
    @Mock
    private RedisLockNotificationService redisNotificationService;
    
    @InjectMocks
    private LockManagementService lockManagementService;
    
    private LockRequestDTO validRequest;
    private GLockRecord existingLock;
    
    @Before
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        
        validRequest = new LockRequestDTO("NC", 12345L, "PRD", "testuser");
        validRequest.setSessionId("session123");
        validRequest.setTimeoutMinutes(30);
        validRequest.setLockType("EXCLUSIVE");
        
        existingLock = new GLockRecord("NC", 12345L, "PRD", "otheruser");
        existingLock.setLockPk(1L);
        existingLock.setSessionId("othersession");
        existingLock.setLockTimestamp(new Date());
        existingLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
    }
    
    @Test
    public void testAcquireLock_Success() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(null);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenAnswer(invocation -> {
            GLockRecord lock = invocation.getArgument(0);
            lock.setLockPk(1L);
            return lock;
        });
        
        // Act
        LockResponseDTO response = lockManagementService.acquireLock(validRequest);
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_SUCCESS, response.getStatus());
        assertNotNull(response.getLockPk());
        
        verify(lockRecordDAO).save(any(GLockRecord.class));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_ACQUIRE), eq("testuser"));
        verify(redisNotificationService).publishLockAcquired(any(GLockRecord.class));
    }
    
    @Test
    public void testAcquireLock_InvalidRequest() {
        // Arrange
        LockRequestDTO invalidRequest = new LockRequestDTO();
        invalidRequest.setModuleCode(""); // Invalid empty module code
        
        // Act
        LockResponseDTO response = lockManagementService.acquireLock(invalidRequest);
        
        // Assert
        assertFalse(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_INVALID_REQUEST, response.getStatus());
        
        verify(lockRecordDAO, never()).save(any(GLockRecord.class));
    }
    
    @Test
    public void testAcquireLock_ConflictWithExistingLock() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(existingLock);
        
        // Act
        LockResponseDTO response = lockManagementService.acquireLock(validRequest);
        
        // Assert
        assertFalse(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_LOCKED_BY_OTHER, response.getStatus());
        assertEquals("otheruser", response.getLockOwner());
        
        verify(lockRecordDAO, never()).save(any(GLockRecord.class));
    }
    
    @Test
    public void testAcquireLock_ReacquireOwnLock() {
        // Arrange
        GLockRecord ownLock = new GLockRecord("NC", 12345L, "PRD", "testuser");
        ownLock.setSessionId("session123");
        ownLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
        ownLock.setLockTimestamp(new Date());
        ownLock.setLockAcquiredCount(1);
        
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(ownLock);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenReturn(ownLock);
        
        // Act
        LockResponseDTO response = lockManagementService.acquireLock(validRequest);
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_ALREADY_OWNED, response.getStatus());
        
        verify(lockRecordDAO).save(any(GLockRecord.class));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_ACQUIRE), eq("testuser"));
    }
    
    @Test
    public void testAcquireLock_ExpiredLockAutoRelease() {
        // Arrange
        GLockRecord expiredLock = new GLockRecord("NC", 12345L, "PRD", "otheruser");
        expiredLock.setLockTimestamp(new Date(System.currentTimeMillis() - 2 * 60 * 60 * 1000)); // 2 hours ago
        expiredLock.setLockTimeoutMinutes(30); // 30 minute timeout
        expiredLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
        
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(expiredLock);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenAnswer(invocation -> invocation.getArgument(0));
        
        // Act
        LockResponseDTO response = lockManagementService.acquireLock(validRequest);
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_SUCCESS, response.getStatus());
        
        verify(lockRecordDAO, times(2)).save(any(GLockRecord.class)); // Once for expired, once for new lock
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_TIMEOUT), eq("SYSTEM"));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_ACQUIRE), eq("testuser"));
    }
    
    @Test
    public void testReleaseLock_Success() {
        // Arrange
        GLockRecord ownLock = new GLockRecord("NC", 12345L, "PRD", "testuser");
        ownLock.setSessionId("session123");
        ownLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
        
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(ownLock);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenReturn(ownLock);
        
        // Act
        LockResponseDTO response = lockManagementService.releaseLock("NC", 12345L, "PRD", "testuser", "session123");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_SUCCESS, response.getStatus());
        
        verify(lockRecordDAO).save(any(GLockRecord.class));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_RELEASE), eq("testuser"));
        verify(redisNotificationService).publishLockReleased(any(GLockRecord.class));
    }
    
    @Test
    public void testReleaseLock_NotOwned() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(existingLock);
        
        // Act
        LockResponseDTO response = lockManagementService.releaseLock("NC", 12345L, "PRD", "testuser", "session123");
        
        // Assert
        assertFalse(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_ERROR, response.getStatus());
        assertTrue(response.getMessage().contains("owned by another user"));
        
        verify(lockRecordDAO, never()).save(any(GLockRecord.class));
    }
    
    @Test
    public void testReleaseLock_NotFound() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(null);
        
        // Act
        LockResponseDTO response = lockManagementService.releaseLock("NC", 12345L, "PRD", "testuser", "session123");
        
        // Assert
        assertFalse(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_NOT_FOUND, response.getStatus());
        
        verify(lockRecordDAO, never()).save(any(GLockRecord.class));
    }
    
    @Test
    public void testCheckLockStatus_NotLocked() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(null);
        
        // Act
        LockResponseDTO response = lockManagementService.checkLockStatus("NC", 12345L, "PRD", "testuser");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals("NOT_LOCKED", response.getStatus());
    }
    
    @Test
    public void testCheckLockStatus_LockedByOther() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(existingLock);
        
        // Act
        LockResponseDTO response = lockManagementService.checkLockStatus("NC", 12345L, "PRD", "testuser");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_LOCKED_BY_OTHER, response.getStatus());
        assertEquals("otheruser", response.getLockOwner());
    }
    
    @Test
    public void testCheckLockStatus_OwnedByCurrentUser() {
        // Arrange
        GLockRecord ownLock = new GLockRecord("NC", 12345L, "PRD", "testuser");
        ownLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
        ownLock.setLockTimestamp(new Date());
        
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(ownLock);
        
        // Act
        LockResponseDTO response = lockManagementService.checkLockStatus("NC", 12345L, "PRD", "testuser");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_ALREADY_OWNED, response.getStatus());
    }
    
    @Test
    public void testUpdateHeartbeat_Success() {
        // Arrange
        GLockRecord ownLock = new GLockRecord("NC", 12345L, "PRD", "testuser");
        ownLock.setSessionId("session123");
        ownLock.setLockStatus(GLockRecord.LOCK_STATUS_LOCKED);
        ownLock.setLockTimestamp(new Date());
        
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(ownLock);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenReturn(ownLock);
        
        // Act
        LockResponseDTO response = lockManagementService.updateHeartbeat("NC", 12345L, "PRD", "testuser", "session123");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_SUCCESS, response.getStatus());
        
        verify(lockRecordDAO).save(any(GLockRecord.class));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_HEARTBEAT), eq("testuser"));
        verify(redisNotificationService).publishLockHeartbeat(any(GLockRecord.class));
    }
    
    @Test
    public void testForceReleaseLock_Success() {
        // Arrange
        when(lockRecordDAO.findActiveLockByRecord("NC", 12345L, "PRD")).thenReturn(existingLock);
        when(lockRecordDAO.save(any(GLockRecord.class))).thenReturn(existingLock);
        
        // Act
        LockResponseDTO response = lockManagementService.forceReleaseLock("NC", 12345L, "PRD", "admin", "Emergency release");
        
        // Assert
        assertTrue(response.isSuccess());
        assertEquals(LockResponseDTO.STATUS_FORCE_RELEASED, response.getStatus());
        
        verify(lockRecordDAO).save(any(GLockRecord.class));
        verify(lockHistoryDAO).createHistoryEntry(any(GLockRecord.class), eq(GLockRecord.ACTION_TYPE_FORCE_RELEASE), eq("admin"));
        verify(redisNotificationService).publishLockForceReleased(any(GLockRecord.class), eq("admin"), eq("Emergency release"));
    }
    
    @Test
    public void testReleaseAllSessionLocks() {
        // Arrange
        when(lockRecordDAO.releaseAllLocksBySession("session123", "PRD", "SYSTEM")).thenReturn(3);
        
        // Act
        int releasedCount = lockManagementService.releaseAllSessionLocks("session123", "PRD", "Session expired");
        
        // Assert
        assertEquals(3, releasedCount);
        
        verify(lockRecordDAO).releaseAllLocksBySession("session123", "PRD", "SYSTEM");
    }
    
    @Test
    public void testGLockRecordUtilityMethods() {
        // Test isExpired method
        GLockRecord expiredLock = new GLockRecord();
        expiredLock.setLockTimestamp(new Date(System.currentTimeMillis() - 2 * 60 * 60 * 1000)); // 2 hours ago
        expiredLock.setLockTimeoutMinutes(30); // 30 minutes
        assertTrue(expiredLock.isExpired());
        
        GLockRecord activeLock = new GLockRecord();
        activeLock.setLockTimestamp(new Date()); // Now
        activeLock.setLockTimeoutMinutes(30); // 30 minutes
        assertFalse(activeLock.isExpired());
        
        // Test isOwnedBy method
        GLockRecord ownedLock = new GLockRecord();
        ownedLock.setLoginId("testuser");
        ownedLock.setSessionId("session123");
        assertTrue(ownedLock.isOwnedBy("testuser", "session123"));
        assertFalse(ownedLock.isOwnedBy("otheruser", "session123"));
        assertFalse(ownedLock.isOwnedBy("testuser", "othersession"));
        
        // Test getLockKey method
        GLockRecord keyLock = new GLockRecord("NC", 12345L, "PRD", "testuser");
        assertEquals("NC:12345:PRD", keyLock.getLockKey());
    }
}