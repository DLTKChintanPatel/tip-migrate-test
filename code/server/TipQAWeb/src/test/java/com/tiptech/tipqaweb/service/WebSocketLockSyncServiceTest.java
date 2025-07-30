// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
package com.tiptech.tipqaweb.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class WebSocketLockSyncServiceTest {

    @Mock
    private RedisTemplate<String, Object> redisTemplate;
    
    @Mock
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Mock
    private SimpMessagingTemplate messagingTemplate;
    
    private WebSocketLockSyncService lockSyncService;
    
    @BeforeEach
    void setUp() {
        lockSyncService = new WebSocketLockSyncService();
        
        // Use reflection to inject mocks since the service uses @Autowired
        try {
            java.lang.reflect.Field redisTemplateField = WebSocketLockSyncService.class.getDeclaredField("redisTemplate");
            redisTemplateField.setAccessible(true);
            redisTemplateField.set(lockSyncService, redisTemplate);
            
            java.lang.reflect.Field messageListenerField = WebSocketLockSyncService.class.getDeclaredField("messageListenerContainer");
            messageListenerField.setAccessible(true);
            messageListenerField.set(lockSyncService, messageListenerContainer);
            
            java.lang.reflect.Field messagingTemplateField = WebSocketLockSyncService.class.getDeclaredField("messagingTemplate");
            messagingTemplateField.setAccessible(true);
            messagingTemplateField.set(lockSyncService, messagingTemplate);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to inject mocks", e);
        }
    }
    
    @Test
    void testAcquireLock_Success() {
        // Given
        String recordId = "12345";
        String moduleCode = "NC";
        String userId = "testUser";
        String sessionId = "session123";
        String businessUnit = "BU001";
        
        // When
        boolean result = lockSyncService.acquireLock(recordId, moduleCode, userId, sessionId, businessUnit);
        
        // Then
        assertTrue(result, "Lock acquisition should succeed for new record");
        
        // Verify Redis publish was called
        verify(redisTemplate, times(1)).convertAndSend(eq("lock_record"), anyString());
        
        // Verify WebSocket broadcast was called
        verify(messagingTemplate, times(2)).convertAndSend(anyString(), any());
    }
    
    @Test
    void testAcquireLock_Conflict() {
        // Given
        String recordId = "12345";
        String moduleCode = "NC";
        String userId1 = "user1";
        String userId2 = "user2";
        String sessionId1 = "session1";
        String sessionId2 = "session2";
        String businessUnit = "BU001";
        
        // When - First user acquires lock
        boolean firstResult = lockSyncService.acquireLock(recordId, moduleCode, userId1, sessionId1, businessUnit);
        
        // When - Second user tries to acquire same lock
        boolean secondResult = lockSyncService.acquireLock(recordId, moduleCode, userId2, sessionId2, businessUnit);
        
        // Then
        assertTrue(firstResult, "First lock acquisition should succeed");
        assertFalse(secondResult, "Second lock acquisition should fail due to conflict");
        
        // Verify conflict message was published
        verify(redisTemplate, atLeast(1)).convertAndSend(eq("lock_conflict"), anyString());
    }
    
    @Test
    void testReleaseLock_Success() {
        // Given
        String recordId = "12345";
        String moduleCode = "NC";
        String userId = "testUser";
        String sessionId = "session123";
        String businessUnit = "BU001";
        
        // First acquire the lock
        lockSyncService.acquireLock(recordId, moduleCode, userId, sessionId, businessUnit);
        
        // When
        boolean result = lockSyncService.releaseLock(recordId, moduleCode, userId, sessionId, businessUnit);
        
        // Then
        assertTrue(result, "Lock release should succeed");
        
        // Verify Redis publish was called for release
        verify(redisTemplate, atLeast(1)).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testGetLockStatus_NotLocked() {
        // Given
        String recordId = "12345";
        String moduleCode = "NC";
        String businessUnit = "BU001";
        
        // When
        WebSocketLockSyncService.LockStatus status = lockSyncService.getLockStatus(recordId, moduleCode, businessUnit);
        
        // Then
        assertNotNull(status, "Lock status should not be null");
        assertFalse(status.isLocked(), "Record should not be locked");
        assertNull(status.getUserId(), "User ID should be null for unlocked record");
    }
    
    @Test
    void testGetLockStatus_Locked() {
        // Given
        String recordId = "12345";
        String moduleCode = "NC";
        String userId = "testUser";
        String sessionId = "session123";
        String businessUnit = "BU001";
        
        // First acquire the lock
        lockSyncService.acquireLock(recordId, moduleCode, userId, sessionId, businessUnit);
        
        // When
        WebSocketLockSyncService.LockStatus status = lockSyncService.getLockStatus(recordId, moduleCode, businessUnit);
        
        // Then
        assertNotNull(status, "Lock status should not be null");
        assertTrue(status.isLocked(), "Record should be locked");
        assertEquals(userId, status.getUserId(), "User ID should match");
        assertEquals(sessionId, status.getSessionId(), "Session ID should match");
    }
    
    @Test
    void testCleanupSessionLocks() {
        // Given
        String recordId1 = "12345";
        String recordId2 = "67890";
        String moduleCode = "NC";
        String userId = "testUser";
        String sessionId = "session123";
        String businessUnit = "BU001";
        
        // Acquire multiple locks for the same session
        lockSyncService.acquireLock(recordId1, moduleCode, userId, sessionId, businessUnit);
        lockSyncService.acquireLock(recordId2, moduleCode, userId, sessionId, businessUnit);
        
        // When
        lockSyncService.cleanupSessionLocks(sessionId);
        
        // Then - Verify both locks are released
        WebSocketLockSyncService.LockStatus status1 = lockSyncService.getLockStatus(recordId1, moduleCode, businessUnit);
        WebSocketLockSyncService.LockStatus status2 = lockSyncService.getLockStatus(recordId2, moduleCode, businessUnit);
        
        assertFalse(status1.isLocked(), "First record should be unlocked after cleanup");
        assertFalse(status2.isLocked(), "Second record should be unlocked after cleanup");
        
        // Verify cleanup messages were published
        verify(redisTemplate, atLeast(2)).convertAndSend(eq("lock_record"), anyString());
    }
}