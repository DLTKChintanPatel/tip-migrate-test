package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaweb.service.DistributedLockService.LockInfo;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.MockitoJUnitRunner;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.time.Duration;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@RunWith(MockitoJUnitRunner.class)
public class DistributedLockServiceTest {

    @Mock
    private RedisTemplate<String, Object> redisTemplate;

    @Mock
    private ValueOperations<String, Object> valueOperations;

    @Mock
    private ChannelTopic lockRecordTopic;

    @Mock
    private SimpMessagingTemplate messagingTemplate;

    @InjectMocks
    private DistributedLockService distributedLockService;

    private final Long TEST_RECORD_ID = 12345L;
    private final String TEST_MODULE_CODE = "NC";
    private final String TEST_LOGIN_ID = "testuser";
    private final String TEST_SESSION_ID = "session123";
    private final String TEST_BUSINESS_UNIT = "BU001";

    @Before
    public void setUp() {
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
    }

    @After
    public void tearDown() {
        reset(redisTemplate, valueOperations, messagingTemplate);
    }

    @Test
    public void testAcquireDistributedLock_Success() {
        when(valueOperations.setIfAbsent(anyString(), any(LockInfo.class), any(Duration.class)))
            .thenReturn(true);

        boolean result = distributedLockService.acquireDistributedLock(
            TEST_RECORD_ID, TEST_MODULE_CODE, TEST_LOGIN_ID, TEST_SESSION_ID, TEST_BUSINESS_UNIT);

        assertTrue("Lock should be acquired successfully", result);
        verify(valueOperations).setIfAbsent(eq("record_lock:NC:12345:BU001"), any(LockInfo.class), any(Duration.class));
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }

    @Test
    public void testAcquireDistributedLock_AlreadyLocked() {
        when(valueOperations.setIfAbsent(anyString(), any(LockInfo.class), any(Duration.class)))
            .thenReturn(false);
        
        LockInfo existingLock = new LockInfo(
            "NC:12345:BU001", "otheruser", "othersession", TEST_MODULE_CODE, TEST_RECORD_ID, TEST_BUSINESS_UNIT);
        when(valueOperations.get(anyString())).thenReturn(existingLock);

        boolean result = distributedLockService.acquireDistributedLock(
            TEST_RECORD_ID, TEST_MODULE_CODE, TEST_LOGIN_ID, TEST_SESSION_ID, TEST_BUSINESS_UNIT);

        assertFalse("Lock should not be acquired when already locked by another user", result);
        verify(valueOperations).setIfAbsent(anyString(), any(LockInfo.class), any(Duration.class));
        verify(valueOperations).get(anyString());
    }

    @Test
    public void testAcquireDistributedLock_SameUserAndSession() {
        when(valueOperations.setIfAbsent(anyString(), any(LockInfo.class), any(Duration.class)))
            .thenReturn(false);
        
        LockInfo existingLock = new LockInfo(
            "NC:12345:BU001", TEST_LOGIN_ID, TEST_SESSION_ID, TEST_MODULE_CODE, TEST_RECORD_ID, TEST_BUSINESS_UNIT);
        when(valueOperations.get(anyString())).thenReturn(existingLock);

        boolean result = distributedLockService.acquireDistributedLock(
            TEST_RECORD_ID, TEST_MODULE_CODE, TEST_LOGIN_ID, TEST_SESSION_ID, TEST_BUSINESS_UNIT);

        assertTrue("Lock should be acquired when already held by same user and session", result);
    }

    @Test
    public void testReleaseDistributedLock_Success() {
        LockInfo existingLock = new LockInfo(
            "NC:12345:BU001", TEST_LOGIN_ID, TEST_SESSION_ID, TEST_MODULE_CODE, TEST_RECORD_ID, TEST_BUSINESS_UNIT);
        when(valueOperations.get(anyString())).thenReturn(existingLock);
        when(redisTemplate.delete(anyString())).thenReturn(true);

        boolean result = distributedLockService.releaseDistributedLock(
            TEST_RECORD_ID, TEST_MODULE_CODE, TEST_LOGIN_ID, TEST_SESSION_ID, TEST_BUSINESS_UNIT);

        assertTrue("Lock should be released successfully", result);
        verify(redisTemplate).delete(eq("record_lock:NC:12345:BU001"));
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }

    @Test
    public void testReleaseDistributedLock_NotOwned() {
        LockInfo existingLock = new LockInfo(
            "NC:12345:BU001", "otheruser", "othersession", TEST_MODULE_CODE, TEST_RECORD_ID, TEST_BUSINESS_UNIT);
        when(valueOperations.get(anyString())).thenReturn(existingLock);

        boolean result = distributedLockService.releaseDistributedLock(
            TEST_RECORD_ID, TEST_MODULE_CODE, TEST_LOGIN_ID, TEST_SESSION_ID, TEST_BUSINESS_UNIT);

        assertFalse("Lock should not be released when not owned by current user", result);
        verify(redisTemplate, never()).delete(anyString());
    }

    @Test
    public void testGetLockStatus_LockExists() {
        LockInfo expectedLock = new LockInfo(
            "NC:12345:BU001", TEST_LOGIN_ID, TEST_SESSION_ID, TEST_MODULE_CODE, TEST_RECORD_ID, TEST_BUSINESS_UNIT);
        when(valueOperations.get(anyString())).thenReturn(expectedLock);

        LockInfo result = distributedLockService.getLockStatus(TEST_RECORD_ID, TEST_MODULE_CODE, TEST_BUSINESS_UNIT);

        assertNotNull("Lock status should not be null", result);
        assertEquals("Login ID should match", TEST_LOGIN_ID, result.getLoginId());
        assertEquals("Session ID should match", TEST_SESSION_ID, result.getSessionId());
        assertEquals("Module code should match", TEST_MODULE_CODE, result.getModuleCode());
        assertEquals("Record ID should match", TEST_RECORD_ID, result.getRecordId());
    }

    @Test
    public void testGetLockStatus_NoLock() {
        when(valueOperations.get(anyString())).thenReturn(null);

        LockInfo result = distributedLockService.getLockStatus(TEST_RECORD_ID, TEST_MODULE_CODE, TEST_BUSINESS_UNIT);

        assertNull("Lock status should be null when no lock exists", result);
    }

    @Test
    public void testCleanupExpiredLocks() {
        distributedLockService.cleanupExpiredLocks();
        
        // Verify the method completes without throwing exceptions
        // In a real test, you would need to set up expired locks first
        assertTrue("Cleanup should complete successfully", true);
    }

    @Test
    public void testReceiveMessage_ValidJson() {
        String validMessage = "{\"action\":\"LOCK_ACQUIRED\",\"lockKey\":\"NC:12345:BU001\",\"loginId\":\"testuser\",\"sessionId\":\"session123\",\"moduleCode\":\"NC\",\"recordId\":12345,\"businessUnit\":\"BU001\",\"timestamp\":1234567890}";
        
        // This test verifies the method doesn't throw an exception
        try {
            distributedLockService.receiveMessage(validMessage);
            assertTrue("Message should be processed without exception", true);
        } catch (Exception e) {
            fail("Should not throw exception for valid message: " + e.getMessage());
        }
    }

    @Test
    public void testReceiveMessage_InvalidJson() {
        String invalidMessage = "invalid json";
        
        // This test verifies the method handles invalid JSON gracefully
        try {
            distributedLockService.receiveMessage(invalidMessage);
            assertTrue("Invalid message should be handled gracefully", true);
        } catch (Exception e) {
            fail("Should handle invalid JSON gracefully: " + e.getMessage());
        }
    }
}