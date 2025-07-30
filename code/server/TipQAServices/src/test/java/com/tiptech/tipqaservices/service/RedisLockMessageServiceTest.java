package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.config.RedisConfig;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.context.junit4.SpringRunner;

import static org.junit.Assert.*;

@RunWith(SpringRunner.class)
@SpringBootTest(classes = {RedisConfig.class, RedisLockMessageService.class})
public class RedisLockMessageServiceTest {

    @Autowired
    private RedisLockMessageService redisLockMessageService;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    private static final String TEST_RECORD_ID = "test-record-123";
    private static final String TEST_USER_ID = "test-user";
    private static final String TEST_SESSION_ID = "test-session-456";

    @Before
    public void setUp() {
        // Clear any existing locks for our test record
        redisLockMessageService.publishLockReleased(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);
        
        // Wait a moment for the message to process
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    @After
    public void tearDown() {
        // Clean up after tests
        redisLockMessageService.publishLockReleased(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);
    }

    @Test
    public void testLockAcquisition() {
        // Initially, record should not be locked
        assertFalse("Record should not be locked initially", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));

        // Publish lock acquired message
        redisLockMessageService.publishLockAcquired(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);

        // Wait for message processing
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Record should now be locked
        assertTrue("Record should be locked after lock acquisition", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));
        
        // Check who has the lock
        assertEquals("Lock should be held by the test user", 
            TEST_USER_ID, redisLockMessageService.getRecordLocker(TEST_RECORD_ID));
    }

    @Test
    public void testLockRelease() {
        // First acquire the lock
        redisLockMessageService.publishLockAcquired(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);
        
        // Wait for message processing
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Verify lock is acquired
        assertTrue("Record should be locked", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));

        // Release the lock
        redisLockMessageService.publishLockReleased(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);

        // Wait for message processing
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Record should no longer be locked
        assertFalse("Record should not be locked after release", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));
        
        // Should return null for the locker
        assertNull("Should return null for released lock", 
            redisLockMessageService.getRecordLocker(TEST_RECORD_ID));
    }

    @Test
    public void testLockRefresh() {
        // First acquire the lock
        redisLockMessageService.publishLockAcquired(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);
        
        // Wait for message processing
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Verify lock is acquired
        assertTrue("Record should be locked", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));

        // Refresh the lock
        redisLockMessageService.publishLockRefresh(TEST_RECORD_ID, TEST_USER_ID, TEST_SESSION_ID);

        // Wait for message processing
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Record should still be locked
        assertTrue("Record should still be locked after refresh", 
            redisLockMessageService.isRecordLocked(TEST_RECORD_ID));
        
        // Should still be locked by the same user
        assertEquals("Lock should still be held by the test user", 
            TEST_USER_ID, redisLockMessageService.getRecordLocker(TEST_RECORD_ID));
    }

    @Test
    public void testMultipleLocks() {
        String record1 = "test-record-1";
        String record2 = "test-record-2";
        String user1 = "user-1";
        String user2 = "user-2";
        String session1 = "session-1";
        String session2 = "session-2";

        // Acquire locks on two different records
        redisLockMessageService.publishLockAcquired(record1, user1, session1);
        redisLockMessageService.publishLockAcquired(record2, user2, session2);

        // Wait for message processing
        try {
            Thread.sleep(300);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Both records should be locked
        assertTrue("Record 1 should be locked", 
            redisLockMessageService.isRecordLocked(record1));
        assertTrue("Record 2 should be locked", 
            redisLockMessageService.isRecordLocked(record2));

        // Check lock holders
        assertEquals("Record 1 should be locked by user 1", 
            user1, redisLockMessageService.getRecordLocker(record1));
        assertEquals("Record 2 should be locked by user 2", 
            user2, redisLockMessageService.getRecordLocker(record2));

        // Get all locks
        var allLocks = redisLockMessageService.getAllLocks();
        assertTrue("Should have at least 2 locks", allLocks.size() >= 2);
        assertTrue("Should contain lock for record 1", allLocks.containsKey(record1));
        assertTrue("Should contain lock for record 2", allLocks.containsKey(record2));

        // Clean up
        redisLockMessageService.publishLockReleased(record1, user1, session1);
        redisLockMessageService.publishLockReleased(record2, user2, session2);
    }

    @Test
    public void testRedisConnectionAndTemplate() {
        // Test basic Redis connectivity through the template
        String testKey = "test-redis-connection";
        String testValue = "Redis is working!";

        // Set a value
        redisTemplate.opsForValue().set(testKey, testValue);

        // Get the value back
        Object retrievedValue = redisTemplate.opsForValue().get(testKey);

        assertEquals("Should be able to set and get values from Redis", 
            testValue, retrievedValue);

        // Clean up
        redisTemplate.delete(testKey);
    }
}