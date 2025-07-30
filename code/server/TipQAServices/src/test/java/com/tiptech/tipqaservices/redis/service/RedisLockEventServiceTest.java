package com.tiptech.tipqaservices.redis.service;

import com.tiptech.tipqaservices.redis.model.LockConflictEvent;
import com.tiptech.tipqaservices.redis.model.LockRecordEvent;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.Mock;
import org.mockito.junit.MockitoJUnitRunner;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;

@RunWith(MockitoJUnitRunner.class)
public class RedisLockEventServiceTest {
    
    @Mock
    private RedisTemplate<String, Object> redisTemplate;
    
    @Mock
    private RedisMessageListenerContainer messageListenerContainer;
    
    private RedisLockEventService lockEventService;
    
    @Before
    public void setUp() {
        lockEventService = new RedisLockEventService();
        ReflectionTestUtils.setField(lockEventService, "redisTemplate", redisTemplate);
        ReflectionTestUtils.setField(lockEventService, "messageListenerContainer", messageListenerContainer);
        ReflectionTestUtils.setField(lockEventService, "serverInstanceId", "test-server-1");
        ReflectionTestUtils.setField(lockEventService, "heartbeatIntervalSeconds", 5);
        
        // Mock Redis operations
        doNothing().when(redisTemplate).convertAndSend(anyString(), any());
        when(redisTemplate.hasKey(anyString())).thenReturn(true);
    }
    
    @Test
    public void testPublishLockAcquired() {
        // Test publishing lock acquired event
        lockEventService.publishLockAcquired("record-123", "user-456", "session-789", "NC", 1L);
        
        // Verify that the record is added to active locks
        assertTrue(lockEventService.getActiveLocks().contains("record-123"));
    }
    
    @Test
    public void testPublishLockReleased() {
        // First acquire a lock
        lockEventService.publishLockAcquired("record-123", "user-456", "session-789", "NC", 1L);
        assertTrue(lockEventService.getActiveLocks().contains("record-123"));
        
        // Then release it
        lockEventService.publishLockReleased("record-123", "user-456", "session-789", "NC", 2L);
        
        // Verify that the record is removed from active locks
        assertFalse(lockEventService.getActiveLocks().contains("record-123"));
    }
    
    @Test
    public void testPublishLockConflict() {
        // Test publishing lock conflict event
        lockEventService.publishLockConflict(
            "record-123", "conflicting-user", "conflicting-session",
            "owner-user", "owner-session", LockConflictEvent.ConflictType.ATTEMPT_ON_LOCKED_RECORD,
            "NC", 1L, 2L, "Attempted to lock already locked record"
        );
        
        // This should not throw any exceptions
        assertTrue(true);
    }
    
    @Test
    public void testEventListeners() {
        AtomicInteger lockEventCount = new AtomicInteger(0);
        AtomicInteger conflictEventCount = new AtomicInteger(0);
        
        Consumer<LockRecordEvent> lockListener = event -> lockEventCount.incrementAndGet();
        Consumer<LockConflictEvent> conflictListener = event -> conflictEventCount.incrementAndGet();
        
        lockEventService.addLockEventListener(lockListener);
        lockEventService.addConflictEventListener(conflictListener);
        
        // Verify listeners are added
        assertEquals(1, ReflectionTestUtils.getField(lockEventService, "lockEventListeners"));
        assertEquals(1, ReflectionTestUtils.getField(lockEventService, "conflictEventListeners"));
        
        // Remove listeners
        lockEventService.removeLockEventListener(lockListener);
        lockEventService.removeConflictEventListener(conflictListener);
    }
    
    @Test
    public void testIsConnected() {
        // Test connection check
        boolean connected = lockEventService.isConnected();
        assertTrue(connected); // Should be true with mocked Redis template
    }
    
    @Test
    public void testActiveLocksConcurrency() {
        // Test concurrent access to active locks
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 100; i++) {
                lockEventService.publishLockAcquired("record-" + i, "user-1", "session-1", "NC", 1L);
            }
        });
        
        Thread t2 = new Thread(() -> {
            for (int i = 50; i < 150; i++) {
                lockEventService.publishLockAcquired("record-" + i, "user-2", "session-2", "NC", 1L);
            }
        });
        
        t1.start();
        t2.start();
        
        try {
            t1.join();
            t2.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        
        // Should have 150 unique locks (0-149)
        assertEquals(150, lockEventService.getActiveLocks().size());
    }
}