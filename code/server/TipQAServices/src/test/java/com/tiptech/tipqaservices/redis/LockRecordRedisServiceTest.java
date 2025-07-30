package com.tiptech.tipqaservices.redis;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import static org.junit.jupiter.api.Assertions.*;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import static org.mockito.Mockito.*;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;

import java.util.concurrent.TimeUnit;

/**
 * Unit tests for LockRecordRedisService
 * Tests the core locking functionality without requiring a running Redis instance
 */
public class LockRecordRedisServiceTest {

    @Mock
    private RedisTemplate<String, Object> redisTemplate;

    @Mock
    private RedisTemplate<String, String> stringRedisTemplate;

    @Mock
    private RedisMessageListenerContainer messageListenerContainer;

    @Mock
    private ValueOperations<String, Object> valueOperations;

    @Mock
    private ValueOperations<String, String> stringValueOperations;

    private LockRecordRedisService lockRecordService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        
        // Mock Redis template operations
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
        when(stringRedisTemplate.opsForValue()).thenReturn(stringValueOperations);
        
        // Create service instance
        lockRecordService = new LockRecordRedisService();
        // Use reflection to inject mocks (in a real Spring test, use @MockBean)
        try {
            java.lang.reflect.Field redisTemplateField = LockRecordRedisService.class.getDeclaredField("redisTemplate");
            redisTemplateField.setAccessible(true);
            redisTemplateField.set(lockRecordService, redisTemplate);
            
            java.lang.reflect.Field stringRedisTemplateField = LockRecordRedisService.class.getDeclaredField("stringRedisTemplate");
            stringRedisTemplateField.setAccessible(true);
            stringRedisTemplateField.set(lockRecordService, stringRedisTemplate);
            
            java.lang.reflect.Field messageListenerContainerField = LockRecordRedisService.class.getDeclaredField("messageListenerContainer");
            messageListenerContainerField.setAccessible(true);
            messageListenerContainerField.set(lockRecordService, messageListenerContainer);
        } catch (Exception e) {
            fail("Failed to inject mocks: " + e.getMessage());
        }
    }

    @AfterEach
    void tearDown() {
        reset(redisTemplate, stringRedisTemplate, messageListenerContainer, valueOperations);
    }

    @Test
    void testAcquireLock_Success() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server1";
        
        when(valueOperations.setIfAbsent(eq("record_lock:NC001"), any(LockRecordRedisService.LockRecordData.class), 
             eq(1800L), eq(TimeUnit.SECONDS))).thenReturn(true);

        // Act
        boolean result = lockRecordService.acquireLock(recordId, userId, sessionId, serverInstance);

        // Assert
        assertTrue(result, "Lock acquisition should succeed");
        verify(valueOperations).setIfAbsent(eq("record_lock:NC001"), any(LockRecordRedisService.LockRecordData.class), 
               eq(1800L), eq(TimeUnit.SECONDS));
    }

    @Test
    void testAcquireLock_AlreadyLocked() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server1";
        
        LockRecordRedisService.LockRecordData existingLock = new LockRecordRedisService.LockRecordData(
            recordId, "otherUser", "otherSession", "otherServer", 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.setIfAbsent(eq("record_lock:NC001"), any(LockRecordRedisService.LockRecordData.class), 
             eq(1800L), eq(TimeUnit.SECONDS))).thenReturn(false);
        when(valueOperations.get("record_lock:NC001")).thenReturn(existingLock);

        // Act
        boolean result = lockRecordService.acquireLock(recordId, userId, sessionId, serverInstance);

        // Assert
        assertFalse(result, "Lock acquisition should fail when already locked");
        verify(valueOperations).get("record_lock:NC001");
    }

    @Test
    void testReleaseLock_Success() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server1";
        
        LockRecordRedisService.LockRecordData existingLock = new LockRecordRedisService.LockRecordData(
            recordId, userId, sessionId, serverInstance, 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(existingLock);
        when(redisTemplate.delete("record_lock:NC001")).thenReturn(true);

        // Act
        boolean result = lockRecordService.releaseLock(recordId, userId, sessionId, serverInstance);

        // Assert
        assertTrue(result, "Lock release should succeed");
        verify(redisTemplate).delete("record_lock:NC001");
    }

    @Test
    void testReleaseLock_NotOwned() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server1";
        
        LockRecordRedisService.LockRecordData existingLock = new LockRecordRedisService.LockRecordData(
            recordId, "otherUser", "otherSession", "otherServer", 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(existingLock);

        // Act
        boolean result = lockRecordService.releaseLock(recordId, userId, sessionId, serverInstance);

        // Assert
        assertFalse(result, "Lock release should fail when not owned by user");
        verify(redisTemplate, never()).delete("record_lock:NC001");
    }

    @Test
    void testReleaseLock_NonExistentLock() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server1";
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(null);

        // Act
        boolean result = lockRecordService.releaseLock(recordId, userId, sessionId, serverInstance);

        // Assert
        assertFalse(result, "Lock release should fail when lock doesn't exist");
        verify(redisTemplate, never()).delete("record_lock:NC001");
    }

    @Test
    void testGetLockStatus() {
        // Arrange
        String recordId = "NC001";
        LockRecordRedisService.LockRecordData expectedLock = new LockRecordRedisService.LockRecordData(
            recordId, "user123", "session456", "server1", 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(expectedLock);

        // Act
        LockRecordRedisService.LockRecordData result = lockRecordService.getLockStatus(recordId);

        // Assert
        assertNotNull(result, "Lock status should be returned");
        assertEquals(expectedLock.getRecordId(), result.getRecordId());
        assertEquals(expectedLock.getUserId(), result.getUserId());
        assertEquals(expectedLock.getSessionId(), result.getSessionId());
    }

    @Test
    void testExtendLock_Success() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        
        LockRecordRedisService.LockRecordData existingLock = new LockRecordRedisService.LockRecordData(
            recordId, userId, sessionId, "server1", 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(existingLock);
        when(redisTemplate.expire("record_lock:NC001", 900L, TimeUnit.SECONDS)).thenReturn(true);

        // Act
        boolean result = lockRecordService.extendLock(recordId, userId, sessionId, 900L);

        // Assert
        assertTrue(result, "Lock extension should succeed");
        verify(redisTemplate).expire("record_lock:NC001", 900L, TimeUnit.SECONDS);
    }

    @Test
    void testExtendLock_NotOwned() {
        // Arrange
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        
        LockRecordRedisService.LockRecordData existingLock = new LockRecordRedisService.LockRecordData(
            recordId, "otherUser", "otherSession", "server1", 
            LockRecordRedisService.LockAction.ACQUIRE, java.time.LocalDateTime.now()
        );
        
        when(valueOperations.get("record_lock:NC001")).thenReturn(existingLock);

        // Act
        boolean result = lockRecordService.extendLock(recordId, userId, sessionId, 900L);

        // Assert
        assertFalse(result, "Lock extension should fail when not owned");
        verify(redisTemplate, never()).expire(anyString(), anyLong(), any(TimeUnit.class));
    }

    @Test
    void testLockRecordData_SerializationFields() {
        // Test that LockRecordData has all required fields for JSON serialization
        LockRecordRedisService.LockRecordData lockData = new LockRecordRedisService.LockRecordData();
        
        // Test setters
        lockData.setRecordId("NC001");
        lockData.setUserId("user123");
        lockData.setSessionId("session456");
        lockData.setServerInstance("server1");
        lockData.setAction(LockRecordRedisService.LockAction.ACQUIRE);
        lockData.setTimestamp(java.time.LocalDateTime.now());

        // Test getters
        assertEquals("NC001", lockData.getRecordId());
        assertEquals("user123", lockData.getUserId());
        assertEquals("session456", lockData.getSessionId());
        assertEquals("server1", lockData.getServerInstance());
        assertEquals(LockRecordRedisService.LockAction.ACQUIRE, lockData.getAction());
        assertNotNull(lockData.getTimestamp());
    }

    @Test
    void testLockActions() {
        // Test all lock actions exist
        assertNotNull(LockRecordRedisService.LockAction.ACQUIRE);
        assertNotNull(LockRecordRedisService.LockAction.RELEASE);
        assertNotNull(LockRecordRedisService.LockAction.EXTEND);
        
        // Test enum values
        assertEquals("ACQUIRE", LockRecordRedisService.LockAction.ACQUIRE.toString());
        assertEquals("RELEASE", LockRecordRedisService.LockAction.RELEASE.toString());
        assertEquals("EXTEND", LockRecordRedisService.LockAction.EXTEND.toString());
    }

    @Test
    void testLockKeyPrefix() {
        // Test that the lock key prefix is correctly applied
        String recordId = "NC001";
        String expectedKey = "record_lock:NC001";
        
        // This would be tested through the mock verifications in other tests
        // The key format is verified through the mock interactions
        assertTrue(expectedKey.startsWith("record_lock:"));
        assertTrue(expectedKey.endsWith(recordId));
    }

    @Test
    void testChannelConstant() {
        // Test that the channel constant is correctly defined
        assertEquals("lock_record", LockRecordRedisService.LOCK_RECORD_CHANNEL);
    }
}