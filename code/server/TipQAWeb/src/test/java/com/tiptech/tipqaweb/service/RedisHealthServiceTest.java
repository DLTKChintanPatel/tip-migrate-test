// LINT_TAG D4A7B2C9E1F5A8B3C6D0E4F7A2B5C8D1E6F9A3B7C0D4E8F1A5B2C9D3E6F0A4B7
/*
 * Unit tests for RedisHealthService
 * Tests health monitoring, fallback behavior, and statistics collection
 */
package com.tiptech.tipqaweb.service;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.MockitoJUnitRunner;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@RunWith(MockitoJUnitRunner.class)
public class RedisHealthServiceTest {

    @Mock
    private RedisTemplate<String, String> redisTemplate;

    @Mock
    private RedisConnectionFactory redisConnectionFactory;

    @Mock
    private ValueOperations<String, String> valueOperations;

    @InjectMocks
    private RedisHealthService redisHealthService;

    @Before
    public void setUp() {
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
    }

    @Test
    public void testPerformHealthCheck_Success() {
        // Arrange
        String testValue = "test_value";
        when(valueOperations.get(anyString())).thenReturn(testValue);
        doNothing().when(valueOperations).set(anyString(), eq(testValue), anyLong(), any());

        // Act
        boolean result = redisHealthService.performHealthCheck();

        // Assert
        assertTrue("Health check should succeed when Redis is available", result);
        assertTrue("Redis should be marked as available", redisHealthService.isRedisAvailable());
    }

    @Test
    public void testPerformHealthCheck_Failure() {
        // Arrange
        when(valueOperations.get(anyString())).thenThrow(new RuntimeException("Redis connection failed"));

        // Act
        boolean result = redisHealthService.performHealthCheck();

        // Assert
        assertFalse("Health check should fail when Redis is unavailable", result);
        assertFalse("Redis should be marked as unavailable", redisHealthService.isRedisAvailable());
    }

    @Test
    public void testPerformHealthCheck_ValueMismatch() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn("wrong_value");
        doNothing().when(valueOperations).set(anyString(), anyString(), anyLong(), any());

        // Act
        boolean result = redisHealthService.performHealthCheck();

        // Assert
        assertFalse("Health check should fail when values don't match", result);
        assertFalse("Redis should be marked as unavailable on value mismatch", redisHealthService.isRedisAvailable());
    }

    @Test
    public void testGetDetailedStatus() {
        // Arrange
        when(valueOperations.get(anyString())).thenReturn("test_value");
        doNothing().when(valueOperations).set(anyString(), eq("test_value"), anyLong(), any());
        
        // Perform a successful health check first
        redisHealthService.performHealthCheck();

        // Act
        RedisHealthService.HealthStatus status = redisHealthService.getDetailedStatus();

        // Assert
        assertNotNull("Health status should not be null", status);
        assertTrue("Status should indicate Redis is available", status.isAvailable());
        assertEquals("Should have no consecutive failures", 0, status.getConsecutiveFailures());
        assertTrue("Last successful check should be recent", 
                  status.getLastSuccessfulCheck() > System.currentTimeMillis() - 5000);
    }

    @Test
    public void testConsecutiveFailures() {
        // Arrange
        when(valueOperations.get(anyString())).thenThrow(new RuntimeException("Redis unavailable"));

        // Act - perform multiple failed health checks
        redisHealthService.performHealthCheck();
        redisHealthService.performHealthCheck();
        redisHealthService.performHealthCheck();

        // Assert
        RedisHealthService.HealthStatus status = redisHealthService.getDetailedStatus();
        assertFalse("Redis should be unavailable", status.isAvailable());
        assertTrue("Should have multiple consecutive failures", status.getConsecutiveFailures() > 0);
    }

    @Test
    public void testHealthStatusToString() {
        // Arrange
        RedisHealthService.HealthStatus status = new RedisHealthService.HealthStatus(
            true, 
            System.currentTimeMillis() - 1000, 
            0, 
            System.currentTimeMillis()
        );

        // Act
        String statusString = status.toString();

        // Assert
        assertNotNull("Status string should not be null", statusString);
        assertTrue("Status string should contain availability info", 
                  statusString.contains("available=true"));
        assertTrue("Status string should contain failures info", 
                  statusString.contains("failures=0"));
    }

    @Test
    public void testHealthStatusSummary_Healthy() {
        // Arrange
        RedisHealthService.HealthStatus status = new RedisHealthService.HealthStatus(
            true, 
            System.currentTimeMillis(), 
            0, 
            System.currentTimeMillis()
        );

        // Act
        String summary = status.getStatusSummary();

        // Assert
        assertEquals("Healthy status should return HEALTHY", "HEALTHY", summary);
    }

    @Test
    public void testHealthStatusSummary_Unhealthy() {
        // Arrange
        long now = System.currentTimeMillis();
        long lastSuccess = now - 60000; // 1 minute ago
        RedisHealthService.HealthStatus status = new RedisHealthService.HealthStatus(
            false, 
            lastSuccess, 
            5, 
            now
        );

        // Act
        String summary = status.getStatusSummary();

        // Assert
        assertTrue("Unhealthy status should contain UNHEALTHY", summary.contains("UNHEALTHY"));
        assertTrue("Unhealthy status should contain failure count", summary.contains("5 consecutive failures"));
    }
}