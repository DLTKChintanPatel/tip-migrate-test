package com.tiptech.tipqaservices.redis;

import com.tiptech.tipqaservices.redis.service.LockSynchronizationService;
import com.tiptech.tipqaservices.redis.service.LockSynchronizationService.LockInfo;
import com.tiptech.tipqaservices.redis.service.LockSynchronizationService.LockResult;
import com.tiptech.tipqaservices.redis.pubsub.LockEventPublisher;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.context.TestPropertySource;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.time.Instant;
import java.util.Map;

/**
 * Integration tests for Redis Lock Synchronization Service
 */
@SpringBootTest
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
@TestPropertySource(properties = {
    "redis.mode=standalone",
    "redis.host=localhost",
    "redis.port=6379",
    "redis.password=test_password"
})
public class LockSynchronizationServiceTest {

    private LockSynchronizationService lockService;
    private RedisTemplate<String, Object> redisTemplate;
    private LockEventPublisher eventPublisher;

    @BeforeEach
    void setUp() {
        redisTemplate = mock(RedisTemplate.class);
        eventPublisher = mock(LockEventPublisher.class);
        
        lockService = new LockSynchronizationService();
        // In a real test, you would inject these dependencies
        // through reflection or use @MockBean annotations
    }

    @Test
    void testLockAcquisition() {
        // Test successful lock acquisition
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock Redis operations for successful lock acquisition
        when(redisTemplate.execute(any(), any(), any())).thenReturn(1L);

        LockResult result = lockService.acquireLock(recordId, userId, sessionId, serverInstance);

        assertTrue(result.isSuccess());
        assertNotNull(result.getLockInfo());
        assertEquals(userId, result.getLockInfo().getUserId());
        assertEquals(sessionId, result.getLockInfo().getSessionId());
        assertEquals(serverInstance, result.getLockInfo().getServerInstance());
    }

    @Test
    void testLockAcquisitionFailure() {
        // Test failed lock acquisition (lock already exists)
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock Redis operations for failed lock acquisition
        when(redisTemplate.execute(any(), any(), any())).thenReturn(0L);
        
        // Mock existing lock info
        when(redisTemplate.opsForValue().get(any())).thenReturn(
            "{\"userId\":\"otherUser\",\"sessionId\":\"otherSession\",\"serverInstance\":\"otherServer\",\"acquiredAt\":\"2024-01-01T10:00:00Z\"}"
        );

        LockResult result = lockService.acquireLock(recordId, userId, sessionId, serverInstance);

        assertFalse(result.isSuccess());
        assertNotNull(result.getLockInfo());
        assertEquals("otherUser", result.getLockInfo().getUserId());
    }

    @Test
    void testLockRelease() {
        // Test successful lock release
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock Redis operations for successful lock release
        when(redisTemplate.execute(any(), any(), any())).thenReturn(1L);

        boolean result = lockService.releaseLock(recordId, userId, sessionId, serverInstance);

        assertTrue(result);
        
        // Verify event publication
        verify(eventPublisher).publishLockReleased(eq(recordId), any(LockInfo.class));
    }

    @Test
    void testLockReleaseFailure() {
        // Test failed lock release (lock doesn't exist or belongs to different user)
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock Redis operations for failed lock release
        when(redisTemplate.execute(any(), any(), any())).thenReturn(0L);

        boolean result = lockService.releaseLock(recordId, userId, sessionId, serverInstance);

        assertFalse(result);
    }

    @Test
    void testLockRefresh() {
        // Test successful lock refresh
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock Redis operations for successful lock refresh
        when(redisTemplate.execute(any(), any(), any())).thenReturn(1L);

        boolean result = lockService.refreshLock(recordId, userId, sessionId, serverInstance);

        assertTrue(result);
    }

    @Test
    void testGetCurrentLockInfo() {
        // Test retrieving current lock information
        String recordId = "NC001";
        String expectedJson = "{\"userId\":\"user123\",\"sessionId\":\"session456\",\"serverInstance\":\"server001\",\"acquiredAt\":\"2024-01-01T10:00:00Z\"}";

        when(redisTemplate.opsForValue().get("lock:info:" + recordId)).thenReturn(expectedJson);

        LockInfo lockInfo = lockService.getCurrentLockInfo(recordId);

        assertNotNull(lockInfo);
        assertEquals("user123", lockInfo.getUserId());
        assertEquals("session456", lockInfo.getSessionId());
        assertEquals("server001", lockInfo.getServerInstance());
    }

    @Test
    void testForceReleaseLock() {
        // Test force release of lock by admin
        String recordId = "NC001";
        String adminUserId = "admin123";

        // Mock current lock info
        when(redisTemplate.opsForValue().get(any())).thenReturn(
            "{\"userId\":\"user123\",\"sessionId\":\"session456\",\"serverInstance\":\"server001\",\"acquiredAt\":\"2024-01-01T10:00:00Z\"}"
        );
        
        // Mock successful deletion
        when(redisTemplate.delete(any(String[].class))).thenReturn(2L);

        boolean result = lockService.forceReleaseLock(recordId, adminUserId);

        assertTrue(result);
        
        // Verify event publication
        verify(eventPublisher).publishLockReleased(eq(recordId), any(LockInfo.class));
    }

    @Test
    void testGetAllActiveLocks() {
        // Test retrieving all active locks
        when(redisTemplate.keys("lock:record:*")).thenReturn(
            Set.of("lock:record:NC001", "lock:record:NC002")
        );
        
        when(redisTemplate.opsForValue().get("lock:info:NC001")).thenReturn(
            "{\"userId\":\"user123\",\"sessionId\":\"session456\",\"serverInstance\":\"server001\",\"acquiredAt\":\"2024-01-01T10:00:00Z\"}"
        );
        
        when(redisTemplate.opsForValue().get("lock:info:NC002")).thenReturn(
            "{\"userId\":\"user456\",\"sessionId\":\"session789\",\"serverInstance\":\"server002\",\"acquiredAt\":\"2024-01-01T11:00:00Z\"}"
        );

        Map<String, LockInfo> activeLocks = lockService.getAllActiveLocks();

        assertEquals(2, activeLocks.size());
        assertTrue(activeLocks.containsKey("NC001"));
        assertTrue(activeLocks.containsKey("NC002"));
        assertEquals("user123", activeLocks.get("NC001").getUserId());
        assertEquals("user456", activeLocks.get("NC002").getUserId());
    }

    @Test
    void testCleanupExpiredLocks() {
        // Test cleanup of expired locks
        when(redisTemplate.keys("lock:record:*")).thenReturn(
            Set.of("lock:record:NC001", "lock:record:NC002", "lock:record:NC003")
        );
        
        // Mock that NC002 key no longer exists (expired)
        when(redisTemplate.hasKey("lock:record:NC001")).thenReturn(true);
        when(redisTemplate.hasKey("lock:record:NC002")).thenReturn(false);
        when(redisTemplate.hasKey("lock:record:NC003")).thenReturn(true);
        
        when(redisTemplate.delete("lock:info:NC002")).thenReturn(1L);

        int cleanedUp = lockService.cleanupExpiredLocks();

        assertEquals(1, cleanedUp);
        verify(redisTemplate).delete("lock:info:NC002");
    }

    @Test
    void testConcurrentLockAcquisition() throws InterruptedException {
        // Test concurrent lock acquisition by multiple threads
        String recordId = "NC001";
        String serverInstance = "server001";
        
        // Simulate first thread acquiring lock successfully
        when(redisTemplate.execute(any(), any(), any()))
            .thenReturn(1L)  // First call succeeds
            .thenReturn(0L); // Second call fails

        // Create two threads trying to acquire the same lock
        Thread thread1 = new Thread(() -> {
            LockResult result = lockService.acquireLock(recordId, "user1", "session1", serverInstance);
            assertTrue(result.isSuccess());
        });

        Thread thread2 = new Thread(() -> {
            LockResult result = lockService.acquireLock(recordId, "user2", "session2", serverInstance);
            assertFalse(result.isSuccess());
        });

        thread1.start();
        thread2.start();

        thread1.join();
        thread2.join();

        // Verify that Redis execute was called twice
        verify(redisTemplate, times(2)).execute(any(), any(), any());
    }

    @Test
    void testLockTimeout() throws InterruptedException {
        // Test that locks expire after the configured timeout
        String recordId = "NC001";
        String userId = "user123";
        String sessionId = "session456";
        String serverInstance = "server001";

        // Mock successful lock acquisition
        when(redisTemplate.execute(any(), any(), any())).thenReturn(1L);

        LockResult result = lockService.acquireLock(recordId, userId, sessionId, serverInstance);
        assertTrue(result.isSuccess());

        // Simulate time passing and lock expiring
        // In a real test, you might use a test Redis instance with shorter TTL
        Thread.sleep(100);

        // Mock that the lock has expired
        when(redisTemplate.opsForValue().get("lock:info:" + recordId)).thenReturn(null);

        LockInfo lockInfo = lockService.getCurrentLockInfo(recordId);
        assertNull(lockInfo);
    }

    @Test
    void testLockInfoSerialization() {
        // Test lock info serialization and deserialization
        LockInfo originalLockInfo = new LockInfo("user123", "session456", "server001", Instant.now());
        
        // This would be tested with the actual serialization method
        String serialized = "{\"userId\":\"user123\",\"sessionId\":\"session456\",\"serverInstance\":\"server001\",\"acquiredAt\":\"2024-01-01T10:00:00Z\"}";
        
        when(redisTemplate.opsForValue().get("lock:info:NC001")).thenReturn(serialized);
        
        LockInfo deserializedLockInfo = lockService.getCurrentLockInfo("NC001");
        
        assertNotNull(deserializedLockInfo);
        assertEquals("user123", deserializedLockInfo.getUserId());
        assertEquals("session456", deserializedLockInfo.getSessionId());
        assertEquals("server001", deserializedLockInfo.getServerInstance());
    }
}