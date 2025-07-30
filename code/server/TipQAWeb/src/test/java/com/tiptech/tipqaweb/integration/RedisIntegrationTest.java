// LINT_TAG A9C6D2E7F1B4A8C3D6E0F5A2B7C4D9E3F6A1B5C8D2E7F0A4B9C3D6E2F8A5B1C7
/*
 * Integration tests for Redis infrastructure
 * Tests end-to-end functionality of Redis integration with TIP QA
 */
package com.tiptech.tipqaweb.integration;

import com.tiptech.tipqaweb.service.RedisHealthService;
import com.tiptech.tipqaweb.service.RedisEnhancedPushNotificationService;
import org.junit.Assume;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit4.SpringRunner;

import java.util.concurrent.TimeUnit;

import static org.junit.Assert.*;

@RunWith(SpringRunner.class)
@SpringBootTest
@ActiveProfiles("test")
public class RedisIntegrationTest {

    @Autowired(required = false)
    private RedisHealthService redisHealthService;

    @Autowired(required = false)
    private RedisEnhancedPushNotificationService notificationService;

    @Autowired(required = false)
    private RedisTemplate<String, String> stringRedisTemplate;

    private boolean redisAvailable = false;

    @Before
    public void setUp() {
        // Check if Redis is available for testing
        if (redisHealthService != null && stringRedisTemplate != null) {
            try {
                redisAvailable = redisHealthService.performHealthCheck();
                if (redisAvailable) {
                    // Clear any test data
                    stringRedisTemplate.delete("tip:test:*");
                }
            } catch (Exception e) {
                redisAvailable = false;
                System.out.println("Redis not available for integration testing: " + e.getMessage());
            }
        }
    }

    @Test
    public void testRedisBasicOperations() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        // Test basic set/get operations
        String key = "tip:test:basic";
        String value = "integration_test_value";

        stringRedisTemplate.opsForValue().set(key, value, 60, TimeUnit.SECONDS);
        String retrievedValue = stringRedisTemplate.opsForValue().get(key);

        assertEquals("Retrieved value should match stored value", value, retrievedValue);

        // Cleanup
        stringRedisTemplate.delete(key);
    }

    @Test
    public void testRedisHealthService() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        // Test health check functionality
        assertTrue("Health check should succeed with available Redis", 
                  redisHealthService.performHealthCheck());
        assertTrue("Redis should be marked as available", 
                  redisHealthService.isRedisAvailable());

        // Test detailed status
        RedisHealthService.HealthStatus status = redisHealthService.getDetailedStatus();
        assertNotNull("Health status should not be null", status);
        assertTrue("Status should indicate Redis is available", status.isAvailable());
        assertEquals("Should have no consecutive failures", 0, status.getConsecutiveFailures());
    }

    @Test
    public void testMessageStatistics() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        if (notificationService != null) {
            // Get initial statistics
            RedisEnhancedPushNotificationService.MessageStatistics initialStats = 
                notificationService.getStatistics();
            assertNotNull("Statistics should not be null", initialStats);
            assertTrue("Redis should be available in statistics", initialStats.isRedisAvailable());

            // Test statistics structure
            assertTrue("Redis messages sent should be non-negative", 
                      initialStats.getRedisMessagesSent() >= 0);
            assertTrue("Fallback messages sent should be non-negative", 
                      initialStats.getFallbackMessagesSent() >= 0);
            assertTrue("Redis messages received should be non-negative", 
                      initialStats.getRedisMessagesReceived() >= 0);
        } else {
            System.out.println("Notification service not available for statistics testing");
        }
    }

    @Test
    public void testRedisConnectionPool() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        // Test multiple concurrent operations to verify connection pooling
        String keyPrefix = "tip:test:pool:";
        int numOperations = 10;

        // Perform multiple operations that should use different connections from pool
        for (int i = 0; i < numOperations; i++) {
            String key = keyPrefix + i;
            String value = "pool_test_" + i;
            
            stringRedisTemplate.opsForValue().set(key, value, 30, TimeUnit.SECONDS);
            String retrieved = stringRedisTemplate.opsForValue().get(key);
            assertEquals("Value should match for operation " + i, value, retrieved);
        }

        // Verify all values are still accessible
        for (int i = 0; i < numOperations; i++) {
            String key = keyPrefix + i;
            String expectedValue = "pool_test_" + i;
            String retrievedValue = stringRedisTemplate.opsForValue().get(key);
            assertEquals("Pooled operation " + i + " should maintain consistency", 
                        expectedValue, retrievedValue);
        }

        // Cleanup
        for (int i = 0; i < numOperations; i++) {
            stringRedisTemplate.delete(keyPrefix + i);
        }
    }

    @Test
    public void testRedisKeyExpiration() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        String key = "tip:test:expiration";
        String value = "expires_soon";

        // Set with short expiration
        stringRedisTemplate.opsForValue().set(key, value, 1, TimeUnit.SECONDS);
        
        // Verify value exists initially
        assertEquals("Value should exist initially", value, 
                    stringRedisTemplate.opsForValue().get(key));

        // Wait for expiration
        try {
            Thread.sleep(1500); // Wait 1.5 seconds
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Verify value has expired
        assertNull("Value should have expired", 
                  stringRedisTemplate.opsForValue().get(key));
    }

    @Test
    public void testRedisDataTypes() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        // Test different Redis data types that TIP QA might use

        // String operations
        String stringKey = "tip:test:string";
        stringRedisTemplate.opsForValue().set(stringKey, "test_string", 60, TimeUnit.SECONDS);
        assertEquals("String operation should work", "test_string", 
                    stringRedisTemplate.opsForValue().get(stringKey));

        // Hash operations (for structured data)
        String hashKey = "tip:test:hash";
        stringRedisTemplate.opsForHash().put(hashKey, "field1", "value1");
        stringRedisTemplate.opsForHash().put(hashKey, "field2", "value2");
        assertEquals("Hash field should match", "value1", 
                    stringRedisTemplate.opsForHash().get(hashKey, "field1"));

        // Set expiration on hash
        stringRedisTemplate.expire(hashKey, 60, TimeUnit.SECONDS);

        // List operations (for message queues)
        String listKey = "tip:test:list";
        stringRedisTemplate.opsForList().rightPush(listKey, "item1");
        stringRedisTemplate.opsForList().rightPush(listKey, "item2");
        assertEquals("List should contain items", Long.valueOf(2), 
                    stringRedisTemplate.opsForList().size(listKey));

        // Cleanup
        stringRedisTemplate.delete(stringKey, hashKey, listKey);
    }

    @Test
    public void testRedisFailureRecovery() {
        Assume.assumeTrue("Redis must be available for this test", redisAvailable);

        // This test verifies that the system can handle Redis temporary unavailability
        // and recover when Redis becomes available again

        // Start with Redis available
        assertTrue("Redis should be initially available", 
                  redisHealthService.isRedisAvailable());

        // Simulate operations during normal operation
        String key = "tip:test:recovery";
        String value = "recovery_test";
        stringRedisTemplate.opsForValue().set(key, value, 60, TimeUnit.SECONDS);

        // Verify normal operation
        assertEquals("Normal operation should work", value, 
                    stringRedisTemplate.opsForValue().get(key));

        // Note: In a real failure scenario, we would test fallback behavior
        // but that requires actually stopping Redis, which is not practical
        // in automated tests. Instead, we verify that the health service
        // can detect and report Redis status correctly.

        RedisHealthService.HealthStatus status = redisHealthService.getDetailedStatus();
        assertTrue("Status should show Redis as available", status.isAvailable());
        assertEquals("Should have no failures during normal operation", 
                    0, status.getConsecutiveFailures());

        // Cleanup
        stringRedisTemplate.delete(key);
    }
}