package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.RecordLockDAO;
import com.tiptech.tipqadatamodel.domain.RecordLock;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.MockitoJUnitRunner;

import java.util.*;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@RunWith(MockitoJUnitRunner.class)
public class RecordLockServiceTest {

    @Mock
    private RecordLockDAO recordLockDAO;

    @Mock
    private UserInfo userInfo;

    @Mock
    private RedisLockService redisLockService;

    @InjectMocks
    private RecordLockService recordLockService;

    @Test
    public void testAcquireLock_Success() {
        // Given
        LockRequestDTO request = new LockRequestDTO("NC", "12345", "WRITE", "session123");
        request.setClientIp("192.168.1.1");
        request.setRecordVersion(1L);
        
        RecordLock mockLock = new RecordLock("NC", "12345", "user1", "session123", "WRITE");
        mockLock.setLockId(1L);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(redisLockService.acquireDistributedLock(anyString(), anyString(), anyString(), anyInt())).thenReturn(true);
        when(recordLockDAO.acquireLock(any(LockRequestDTO.class), anyString())).thenReturn(mockLock);

        // When
        LockResponseDTO response = recordLockService.acquireLock(request);

        // Then
        assertNotNull(response);
        assertTrue(response.getLockAcquired());
        assertEquals(EnumTypes.MESSAGE_TYPE.SUCCESS, response.getMessageType());
        assertEquals(mockLock.getLockId(), response.getLockId());
        
        verify(recordLockDAO).acquireLock(request, "user1");
        verify(redisLockService).acquireDistributedLock(anyString(), eq("user1"), eq("session123"), eq(300));
    }

    @Test
    public void testAcquireLock_DistributedLockFailed() {
        // Given
        LockRequestDTO request = new LockRequestDTO("NC", "12345", "WRITE", "session123");
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(redisLockService.acquireDistributedLock(anyString(), anyString(), anyString(), anyInt())).thenReturn(false);

        // When
        LockResponseDTO response = recordLockService.acquireLock(request);

        // Then
        assertNotNull(response);
        assertFalse(response.getLockAcquired());
        assertEquals("DISTRIBUTED_LOCK_CONFLICT", response.getConflictReason());
        assertEquals(EnumTypes.MESSAGE_TYPE.WARNING, response.getMessageType());
        
        // Should not call DAO if distributed lock fails
        verify(recordLockDAO, never()).acquireLock(any(), any());
    }

    @Test
    public void testAcquireLock_DatabaseLockFailed() {
        // Given
        LockRequestDTO request = new LockRequestDTO("NC", "12345", "WRITE", "session123");
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(redisLockService.acquireDistributedLock(anyString(), anyString(), anyString(), anyInt())).thenReturn(true);
        when(recordLockDAO.acquireLock(any(LockRequestDTO.class), anyString())).thenReturn(null);
        when(recordLockDAO.getActiveLocks(anyString(), anyString())).thenReturn(Collections.emptyList());

        // When
        LockResponseDTO response = recordLockService.acquireLock(request);

        // Then
        assertNotNull(response);
        assertFalse(response.getLockAcquired());
        assertEquals(EnumTypes.MESSAGE_TYPE.WARNING, response.getMessageType());
        
        // Should release distributed lock if database lock fails
        verify(redisLockService).releaseDistributedLock(anyString(), eq("user1"), eq("session123"));
    }

    @Test
    public void testReleaseLock_Success() {
        // Given
        String recordType = "NC";
        String recordId = "12345";
        String sessionId = "session123";
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.releaseLock(recordType, recordId, "user1", sessionId)).thenReturn(true);
        when(redisLockService.releaseDistributedLock(anyString(), anyString(), anyString())).thenReturn(true);

        // When
        BaseDTO response = recordLockService.releaseLock(recordType, recordId, sessionId);

        // Then
        assertNotNull(response);
        assertEquals(EnumTypes.MESSAGE_TYPE.SUCCESS, response.getMessageType());
        assertTrue(response.getMessage().contains("released successfully"));
        
        verify(recordLockDAO).releaseLock(recordType, recordId, "user1", sessionId);
        verify(redisLockService).releaseDistributedLock(anyString(), eq("user1"), eq(sessionId));
    }

    @Test
    public void testGetLockStatus_WithActiveLocks() {
        // Given
        String recordType = "NC";
        String recordId = "12345";
        
        RecordLock activeLock = new RecordLock(recordType, recordId, "user2", "session456", "WRITE");
        activeLock.setLockId(2L);
        List<RecordLock> activeLocks = Arrays.asList(activeLock);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.getActiveLocks(recordType, recordId)).thenReturn(activeLocks);

        // When
        LockStatusDTO response = recordLockService.getLockStatus(recordType, recordId);

        // Then
        assertNotNull(response);
        assertTrue(response.getHasActiveLock());
        assertEquals(1, response.getTotalActiveLocks().intValue());
        assertFalse(response.getCanAcquireLock()); // Different user has WRITE lock
        assertNotNull(response.getActiveLocks());
        assertEquals(1, response.getActiveLocks().size());
        
        LockHolderInfoDTO holder = response.getActiveLocks().get(0);
        assertEquals("user2", holder.getUserId());
        assertFalse(holder.getIsCurrentUser());
    }

    @Test
    public void testValidateLockBeforeSave_Success() {
        // Given
        LockValidationRequestDTO request = new LockValidationRequestDTO("NC", "12345", "session123", 1L);
        
        RecordLock userLock = new RecordLock("NC", "12345", "user1", "session123", "WRITE");
        List<RecordLock> activeLocks = Arrays.asList(userLock);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.getActiveLocks("NC", "12345")).thenReturn(activeLocks);
        when(recordLockDAO.getCurrentRecordVersion("NC", "12345")).thenReturn(1L);

        // When
        LockValidationResponseDTO response = recordLockService.validateLockBeforeSave(request);

        // Then
        assertNotNull(response);
        assertTrue(response.getCanSave());
        assertEquals("SUCCESS", response.getValidationResult());
        assertEquals(EnumTypes.MESSAGE_TYPE.SUCCESS, response.getMessageType());
    }

    @Test
    public void testValidateLockBeforeSave_NoLock() {
        // Given
        LockValidationRequestDTO request = new LockValidationRequestDTO("NC", "12345", "session123", 1L);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.getActiveLocks("NC", "12345")).thenReturn(Collections.emptyList());

        // When
        LockValidationResponseDTO response = recordLockService.validateLockBeforeSave(request);

        // Then
        assertNotNull(response);
        assertFalse(response.getCanSave());
        assertEquals("NO_LOCK", response.getValidationResult());
        assertTrue(response.getRequiresRefresh());
        assertEquals("REFRESH_REQUIRED", response.getRefreshAction());
    }

    @Test
    public void testValidateLockBeforeSave_VersionConflict() {
        // Given
        LockValidationRequestDTO request = new LockValidationRequestDTO("NC", "12345", "session123", 1L);
        
        RecordLock userLock = new RecordLock("NC", "12345", "user1", "session123", "WRITE");
        List<RecordLock> activeLocks = Arrays.asList(userLock);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.getActiveLocks("NC", "12345")).thenReturn(activeLocks);
        when(recordLockDAO.getCurrentRecordVersion("NC", "12345")).thenReturn(2L); // Different version

        // When
        LockValidationResponseDTO response = recordLockService.validateLockBeforeSave(request);

        // Then
        assertNotNull(response);
        assertFalse(response.getCanSave());
        assertEquals("VERSION_CONFLICT", response.getValidationResult());
        assertEquals(Long.valueOf(1), response.getExpectedRecordVersion());
        assertEquals(Long.valueOf(2), response.getActualRecordVersion());
        assertTrue(response.getRequiresRefresh());
        assertEquals("MERGE_CHANGES", response.getRefreshAction());
    }

    @Test
    public void testUpgradeLock_Success() {
        // Given
        LockUpgradeRequestDTO request = new LockUpgradeRequestDTO("NC", "12345", "session123", "EXCLUSIVE");
        
        RecordLock userLock = new RecordLock("NC", "12345", "user1", "session123", "WRITE");
        userLock.setLockId(1L);
        List<RecordLock> activeLocks = Arrays.asList(userLock);
        
        when(userInfo.getCurrentUserId()).thenReturn("user1");
        when(recordLockDAO.getActiveLocks("NC", "12345")).thenReturn(activeLocks);

        // When
        LockResponseDTO response = recordLockService.upgradeLock(request);

        // Then
        assertNotNull(response);
        assertTrue(response.getLockAcquired());
        assertEquals(EnumTypes.MESSAGE_TYPE.SUCCESS, response.getMessageType());
        
        verify(recordLockDAO).updateLock(any(RecordLock.class));
    }

    @Test
    public void testCleanupExpiredLocks() {
        // Given
        when(recordLockDAO.cleanupExpiredLocks()).thenReturn(5);

        // When
        int result = recordLockService.cleanupExpiredLocks();

        // Then
        assertEquals(5, result);
        verify(recordLockDAO).cleanupExpiredLocks();
        verify(redisLockService).cleanupExpiredLocks();
    }
}