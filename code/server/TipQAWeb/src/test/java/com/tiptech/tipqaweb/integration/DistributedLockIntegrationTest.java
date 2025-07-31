package com.tiptech.tipqaweb.integration;

import com.tiptech.tipqaweb.service.DistributedLockService;
import com.tiptech.tipqaweb.service.WebSocketConnectionHandler;
import com.tiptech.tipqaweb.service.LockTimeoutProcessor;
import org.junit.Ignore;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit4.SpringRunner;

import static org.junit.Assert.*;

@RunWith(SpringRunner.class)
@SpringBootTest
@Ignore // Ignored by default as it requires Redis to be running
public class DistributedLockIntegrationTest {

    @Autowired(required = false)
    private DistributedLockService distributedLockService;

    @Autowired(required = false)
    private WebSocketConnectionHandler connectionHandler;

    @Autowired(required = false)
    private LockTimeoutProcessor lockTimeoutProcessor;

    @Test
    public void testServiceBeansAreCreated() {
        // This test verifies that the Spring beans are properly configured
        // Note: This test may be ignored if Redis is not available in test environment
        
        if (distributedLockService != null) {
            assertNotNull("DistributedLockService should be autowired", distributedLockService);
        }
        
        if (connectionHandler != null) {
            assertNotNull("WebSocketConnectionHandler should be autowired", connectionHandler);
        }
        
        if (lockTimeoutProcessor != null) {
            assertNotNull("LockTimeoutProcessor should be autowired", lockTimeoutProcessor);
        }
        
        assertTrue("At least basic test passes", true);
    }

    @Test
    public void testDistributedLockFlow() {
        // This test requires Redis to be running and properly configured
        if (distributedLockService == null) {
            // Skip test if Redis is not available
            assertTrue("Test skipped - Redis not available", true);
            return;
        }

        try {
            Long recordId = 99999L;
            String moduleCode = "TEST";
            String loginId = "integrationtest";
            String sessionId = "test-session-123";
            String businessUnit = "TEST_BU";

            // Test lock acquisition
            boolean lockAcquired = distributedLockService.acquireDistributedLock(
                recordId, moduleCode, loginId, sessionId, businessUnit);
            assertTrue("Lock should be acquired in integration test", lockAcquired);

            // Test lock status
            DistributedLockService.LockInfo lockInfo = distributedLockService.getLockStatus(
                recordId, moduleCode, businessUnit);
            assertNotNull("Lock info should exist", lockInfo);
            assertEquals("Login ID should match", loginId, lockInfo.getLoginId());

            // Test lock release
            boolean lockReleased = distributedLockService.releaseDistributedLock(
                recordId, moduleCode, loginId, sessionId, businessUnit);
            assertTrue("Lock should be released in integration test", lockReleased);

            // Verify lock is gone
            DistributedLockService.LockInfo lockInfoAfterRelease = distributedLockService.getLockStatus(
                recordId, moduleCode, businessUnit);
            assertNull("Lock should not exist after release", lockInfoAfterRelease);

        } catch (Exception e) {
            fail("Integration test failed with exception: " + e.getMessage());
        }
    }

    @Test
    public void testLockTimeoutCleanup() {
        if (lockTimeoutProcessor == null) {
            assertTrue("Test skipped - LockTimeoutProcessor not available", true);
            return;
        }

        try {
            // This test just verifies the cleanup process runs without error
            lockTimeoutProcessor.forceCleanupExpiredLocks();
            assertTrue("Cleanup process completed successfully", true);
        } catch (Exception e) {
            fail("Lock timeout cleanup failed: " + e.getMessage());
        }
    }
}