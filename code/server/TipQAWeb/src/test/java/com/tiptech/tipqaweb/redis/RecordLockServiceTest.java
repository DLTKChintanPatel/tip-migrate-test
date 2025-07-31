package com.tiptech.tipqaweb.redis;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for RecordLockService
 * 
 * Tests the core functionality of the record lock system including:
 * - Lock acquisition and release
 * - Conflict detection
 * - Lock expiration handling
 * - Pub/sub messaging
 */
@ExtendWith(MockitoExtension.class)
class RecordLockServiceTest {
    
    @Mock
    private StringRedisTemplate redisTemplate;
    
    @Mock
    private ValueOperations<String, String> valueOperations;
    
    @Mock
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Mock
    private SimpMessagingTemplate messagingTemplate;
    
    private RecordLockService recordLockService;
    
    @BeforeEach
    void setUp() {
        recordLockService = new RecordLockService();
        
        // Set up mocks using reflection since fields are private
        try {
            java.lang.reflect.Field redisTemplateField = RecordLockService.class.getDeclaredField("redisTemplate");
            redisTemplateField.setAccessible(true);
            redisTemplateField.set(recordLockService, redisTemplate);
            
            java.lang.reflect.Field messageListenerField = RecordLockService.class.getDeclaredField("messageListenerContainer");
            messageListenerField.setAccessible(true);
            messageListenerField.set(recordLockService, messageListenerContainer);
            
            java.lang.reflect.Field messagingTemplateField = RecordLockService.class.getDeclaredField("messagingTemplate");
            messagingTemplateField.setAccessible(true);
            messagingTemplateField.set(recordLockService, messagingTemplate);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to set up test mocks", e);
        }
        
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
    }
    
    @Test
    void testAcquireLock_Success() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String userName = "John Doe";
        String sessionId = "session123";
        String phase = "Discrepancy";
        
        // Mock Redis operations - no existing lock
        when(valueOperations.get(anyString())).thenReturn(null);
        when(valueOperations.set(anyString(), anyString(), anyLong(), any(TimeUnit.class))).thenReturn(true);
        
        // Act
        RecordLockService.LockResult result = recordLockService.acquireLock(
            recordId, recordType, userId, userName, sessionId, phase
        );
        
        // Assert
        assertTrue(result.isSuccess());
        assertFalse(result.isConflict());
        assertNotNull(result.getLockInfo());
        assertEquals(recordId, result.getLockInfo().getRecordId());
        assertEquals(userId, result.getLockInfo().getUserId());
        assertEquals(userName, result.getLockInfo().getUserName());
        assertEquals(phase, result.getLockInfo().getPhase());
        
        // Verify Redis operations
        verify(valueOperations).get("tip:lock:NC:NC123456");
        verify(valueOperations).set(eq("tip:lock:NC:NC123456"), anyString(), eq(1800L), eq(TimeUnit.SECONDS));
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testAcquireLock_Conflict() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String userName = "John Doe";
        String sessionId = "session123";
        String phase = "Discrepancy";
        
        // Mock existing lock by different user
        String existingLockJson = "{\"recordId\":\"NC123456\",\"recordType\":\"NC\",\"userId\":\"user456\",\"userName\":\"Jane Smith\",\"sessionId\":\"session456\",\"phase\":\"Identification\",\"lockTime\":\"2025-07-31T10:00:00\",\"lastActivity\":\"2025-07-31T10:00:00\"}";
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(existingLockJson);
        
        // Act
        RecordLockService.LockResult result = recordLockService.acquireLock(
            recordId, recordType, userId, userName, sessionId, phase
        );
        
        // Assert
        assertFalse(result.isSuccess());
        assertTrue(result.isConflict());
        assertNotNull(result.getLockInfo());
        assertEquals("user456", result.getLockInfo().getUserId());
        assertEquals("Jane Smith", result.getLockInfo().getUserName());
        
        // Verify no new lock was created
        verify(valueOperations, never()).set(anyString(), anyString(), anyLong(), any(TimeUnit.class));
    }
    
    @Test
    void testAcquireLock_RefreshExisting() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String userName = "John Doe";
        String sessionId = "session123";
        String phase = "Discrepancy";
        
        // Mock existing lock by same user/session
        String existingLockJson = "{\"recordId\":\"NC123456\",\"recordType\":\"NC\",\"userId\":\"user123\",\"userName\":\"John Doe\",\"sessionId\":\"session123\",\"phase\":\"Identification\",\"lockTime\":\"2025-07-31T10:00:00\",\"lastActivity\":\"2025-07-31T10:00:00\"}";
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(existingLockJson);
        when(valueOperations.set(anyString(), anyString(), anyLong(), any(TimeUnit.class))).thenReturn(true);
        
        // Act
        RecordLockService.LockResult result = recordLockService.acquireLock(
            recordId, recordType, userId, userName, sessionId, phase
        );
        
        // Assert
        assertTrue(result.isSuccess());
        assertFalse(result.isConflict());
        assertNotNull(result.getLockInfo());
        assertEquals(userId, result.getLockInfo().getUserId());
        
        // Verify lock was refreshed
        verify(valueOperations).set(eq("tip:lock:NC:NC123456"), anyString(), eq(1800L), eq(TimeUnit.SECONDS));
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testReleaseLock_Success() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String sessionId = "session123";
        
        // Mock existing lock by same user/session
        String existingLockJson = "{\"recordId\":\"NC123456\",\"recordType\":\"NC\",\"userId\":\"user123\",\"userName\":\"John Doe\",\"sessionId\":\"session123\",\"phase\":\"Discrepancy\",\"lockTime\":\"2025-07-31T10:00:00\",\"lastActivity\":\"2025-07-31T10:00:00\"}";
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(existingLockJson);
        when(redisTemplate.delete("tip:lock:NC:NC123456")).thenReturn(true);
        
        // Act
        RecordLockService.LockResult result = recordLockService.releaseLock(
            recordId, recordType, userId, sessionId
        );
        
        // Assert
        assertTrue(result.isSuccess());
        assertNotNull(result.getLockInfo());
        assertEquals(userId, result.getLockInfo().getUserId());
        
        // Verify Redis operations
        verify(redisTemplate).delete("tip:lock:NC:NC123456");
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testReleaseLock_NotOwned() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String sessionId = "session123";
        
        // Mock existing lock by different user
        String existingLockJson = "{\"recordId\":\"NC123456\",\"recordType\":\"NC\",\"userId\":\"user456\",\"userName\":\"Jane Smith\",\"sessionId\":\"session456\",\"phase\":\"Discrepancy\",\"lockTime\":\"2025-07-31T10:00:00\",\"lastActivity\":\"2025-07-31T10:00:00\"}";
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(existingLockJson);
        
        // Act
        RecordLockService.LockResult result = recordLockService.releaseLock(
            recordId, recordType, userId, sessionId
        );
        
        // Assert
        assertFalse(result.isSuccess());
        assertTrue(result.getMessage().contains("not owned by this user"));
        
        // Verify lock was not deleted
        verify(redisTemplate, never()).delete(anyString());
    }
    
    @Test
    void testReleaseLock_NoLock() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        String userId = "user123";
        String sessionId = "session123";
        
        // Mock no existing lock
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(null);
        
        // Act
        RecordLockService.LockResult result = recordLockService.releaseLock(
            recordId, recordType, userId, sessionId
        );
        
        // Assert
        assertFalse(result.isSuccess());
        assertTrue(result.getMessage().contains("No lock found"));
        
        // Verify no delete operation
        verify(redisTemplate, never()).delete(anyString());
    }
    
    @Test
    void testCheckLock_LockExists() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        
        String lockJson = "{\"recordId\":\"NC123456\",\"recordType\":\"NC\",\"userId\":\"user123\",\"userName\":\"John Doe\",\"sessionId\":\"session123\",\"phase\":\"Discrepancy\",\"lockTime\":\"2025-07-31T10:00:00\",\"lastActivity\":\"2025-07-31T10:00:00\"}";
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(lockJson);
        
        // Act
        RecordLockService.LockInfo lockInfo = recordLockService.checkLock(recordId, recordType);
        
        // Assert
        assertNotNull(lockInfo);
        assertEquals(recordId, lockInfo.getRecordId());
        assertEquals("user123", lockInfo.getUserId());
        assertEquals("John Doe", lockInfo.getUserName());
        assertEquals("Discrepancy", lockInfo.getPhase());
    }
    
    @Test
    void testCheckLock_NoLock() {
        // Arrange
        String recordId = "NC123456";
        String recordType = "NC";
        
        when(valueOperations.get("tip:lock:NC:NC123456")).thenReturn(null);
        
        // Act
        RecordLockService.LockInfo lockInfo = recordLockService.checkLock(recordId, recordType);
        
        // Assert
        assertNull(lockInfo);
    }
    
    @Test
    void testLockInfo_UpdateActivity() {
        // Arrange
        RecordLockService.LockInfo lockInfo = new RecordLockService.LockInfo(
            "NC123456", "NC", "user123", "John Doe", "session123", "Discrepancy"
        );
        
        java.time.LocalDateTime initialActivity = lockInfo.getLastActivity();
        
        // Act
        try {
            Thread.sleep(10); // Small delay to ensure time difference
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        lockInfo.updateActivity();
        
        // Assert
        assertTrue(lockInfo.getLastActivity().isAfter(initialActivity));
    }
    
    @Test
    void testLockResult_FactoryMethods() {
        // Test success result
        RecordLockService.LockInfo lockInfo = new RecordLockService.LockInfo(
            "NC123456", "NC", "user123", "John Doe", "session123", "Discrepancy"
        );
        
        RecordLockService.LockResult successResult = RecordLockService.LockResult.success(lockInfo);
        assertTrue(successResult.isSuccess());
        assertFalse(successResult.isConflict());
        assertEquals(lockInfo, successResult.getLockInfo());
        
        // Test conflict result
        RecordLockService.LockResult conflictResult = RecordLockService.LockResult.conflict(lockInfo);
        assertFalse(conflictResult.isSuccess());
        assertTrue(conflictResult.isConflict());
        assertEquals(lockInfo, conflictResult.getLockInfo());
        
        // Test error result
        RecordLockService.LockResult errorResult = RecordLockService.LockResult.error("Test error");
        assertFalse(errorResult.isSuccess());
        assertFalse(errorResult.isConflict());
        assertEquals("Test error", errorResult.getMessage());
        assertNull(errorResult.getLockInfo());
    }
}