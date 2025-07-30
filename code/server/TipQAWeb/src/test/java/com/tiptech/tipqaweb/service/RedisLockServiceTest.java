// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Test class for RedisLockService
 * Tests distributed locking functionality
 */
package com.tiptech.tipqaweb.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RedisLockServiceTest {

    @Mock
    private RedisTemplate<String, String> stringRedisTemplate;

    @Mock
    private ValueOperations<String, String> valueOperations;

    @Mock
    private LockRecordMessageService lockRecordMessageService;

    @InjectMocks
    private RedisLockService redisLockService;

    @BeforeEach
    void setUp() {
        when(stringRedisTemplate.opsForValue()).thenReturn(valueOperations);
    }

    @Test
    void testAcquireLock_Success() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        when(valueOperations.setIfAbsent(anyString(), anyString(), any(Duration.class)))
                .thenReturn(true);

        // Act
        boolean result = redisLockService.acquireLock(recordId, userId);

        // Assert
        assertTrue(result);
        verify(valueOperations).setIfAbsent(eq("record_lock:" + recordId), anyString(), any(Duration.class));
        verify(lockRecordMessageService).publishLockMessage(eq(recordId), eq(userId), anyString());
    }

    @Test
    void testAcquireLock_AlreadyLocked() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        when(valueOperations.setIfAbsent(anyString(), anyString(), any(Duration.class)))
                .thenReturn(false);

        // Act
        boolean result = redisLockService.acquireLock(recordId, userId);

        // Assert
        assertFalse(result);
        verify(valueOperations).setIfAbsent(eq("record_lock:" + recordId), anyString(), any(Duration.class));
        verify(lockRecordMessageService, never()).publishLockMessage(anyString(), anyString(), anyString());
    }

    @Test
    void testReleaseLock_Success() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        String serverId = redisLockService.getServerId();
        String expectedLockValue = userId + ":" + serverId + ":" + System.currentTimeMillis();
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(expectedLockValue);
        when(stringRedisTemplate.delete("record_lock:" + recordId)).thenReturn(true);

        // Act
        boolean result = redisLockService.releaseLock(recordId, userId);

        // Assert
        assertTrue(result);
        verify(valueOperations).get("record_lock:" + recordId);
        verify(stringRedisTemplate).delete("record_lock:" + recordId);
        verify(lockRecordMessageService).publishUnlockMessage(eq(recordId), eq(userId), anyString());
    }

    @Test
    void testReleaseLock_NotOwner() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        String otherUserLockValue = "otheruser:server:123456789";
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(otherUserLockValue);

        // Act
        boolean result = redisLockService.releaseLock(recordId, userId);

        // Assert
        assertFalse(result);
        verify(valueOperations).get("record_lock:" + recordId);
        verify(stringRedisTemplate, never()).delete(anyString());
        verify(lockRecordMessageService, never()).publishUnlockMessage(anyString(), anyString(), anyString());
    }

    @Test
    void testIsLocked_True() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        when(stringRedisTemplate.hasKey("record_lock:" + recordId)).thenReturn(true);

        // Act
        boolean result = redisLockService.isLocked(recordId);

        // Assert
        assertTrue(result);
        verify(stringRedisTemplate).hasKey("record_lock:" + recordId);
    }

    @Test
    void testIsLocked_False() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        when(stringRedisTemplate.hasKey("record_lock:" + recordId)).thenReturn(false);

        // Act
        boolean result = redisLockService.isLocked(recordId);

        // Assert
        assertFalse(result);
        verify(stringRedisTemplate).hasKey("record_lock:" + recordId);
    }

    @Test
    void testGetLockHolder_Exists() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        String serverId = "server456";
        long timestamp = System.currentTimeMillis();
        String lockValue = userId + ":" + serverId + ":" + timestamp;
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(lockValue);

        // Act
        RedisLockService.LockInfo result = redisLockService.getLockHolder(recordId);

        // Assert
        assertNotNull(result);
        assertEquals(recordId, result.getRecordId());
        assertEquals(userId, result.getUserId());
        assertEquals(serverId, result.getServerId());
        assertEquals(timestamp, result.getTimestamp());
    }

    @Test
    void testGetLockHolder_NotExists() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(null);

        // Act
        RedisLockService.LockInfo result = redisLockService.getLockHolder(recordId);

        // Assert
        assertNull(result);
    }

    @Test
    void testForceUnlock_Success() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String lockValue = "user123:server456:123456789";
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(lockValue);
        when(stringRedisTemplate.delete("record_lock:" + recordId)).thenReturn(true);

        // Act
        boolean result = redisLockService.forceUnlock(recordId);

        // Assert
        assertTrue(result);
        verify(valueOperations).get("record_lock:" + recordId);
        verify(stringRedisTemplate).delete("record_lock:" + recordId);
        verify(lockRecordMessageService).publishUnlockMessage(eq(recordId), eq("user123"), anyString());
    }

    @Test
    void testExtendLock_Success() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        String serverId = redisLockService.getServerId();
        String expectedLockValue = userId + ":" + serverId + ":" + System.currentTimeMillis();
        long additionalSeconds = 300L;
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(expectedLockValue);
        when(stringRedisTemplate.expire(eq("record_lock:" + recordId), any(Duration.class))).thenReturn(true);

        // Act
        boolean result = redisLockService.extendLock(recordId, userId, additionalSeconds);

        // Assert
        assertTrue(result);
        verify(valueOperations).get("record_lock:" + recordId);
        verify(stringRedisTemplate).expire(eq("record_lock:" + recordId), eq(Duration.ofSeconds(additionalSeconds)));
    }

    @Test
    void testExtendLock_NotOwner() {
        // Arrange
        String recordId = "TEST_RECORD_001";
        String userId = "user123";
        String otherUserLockValue = "otheruser:server:123456789";
        long additionalSeconds = 300L;
        
        when(valueOperations.get("record_lock:" + recordId)).thenReturn(otherUserLockValue);

        // Act
        boolean result = redisLockService.extendLock(recordId, userId, additionalSeconds);

        // Assert
        assertFalse(result);
        verify(valueOperations).get("record_lock:" + recordId);
        verify(stringRedisTemplate, never()).expire(anyString(), any(Duration.class));
    }
}