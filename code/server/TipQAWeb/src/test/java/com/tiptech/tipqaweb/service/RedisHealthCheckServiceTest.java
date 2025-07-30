// LINT_TAG 935A2230339EE16581DE79E8B68D8D8E35701EC9151248329A6D0E99F08B0643
/*
 * Test class for RedisHealthCheckService
 * Tests Redis health check and monitoring functionality
 */
package com.tiptech.tipqaweb.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.data.redis.connection.RedisConnection;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisCallback;
import org.springframework.data.redis.core.RedisTemplate;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RedisHealthCheckServiceTest {

    @Mock
    private RedisTemplate<String, String> stringRedisTemplate;

    @Mock
    private RedisConnectionFactory redisConnectionFactory;

    @Mock
    private RedisConnection redisConnection;

    @InjectMocks
    private RedisHealthCheckService redisHealthCheckService;

    @BeforeEach
    void setUp() {
        when(redisConnectionFactory.getConnection()).thenReturn(redisConnection);
    }

    @Test
    void testIsRedisAvailable_Success() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenReturn("PONG");

        // Act
        boolean result = redisHealthCheckService.isRedisAvailable();

        // Assert
        assertTrue(result);
        verify(stringRedisTemplate).execute(any(RedisCallback.class));
    }

    @Test
    void testIsRedisAvailable_Failure() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenThrow(new RuntimeException("Connection failed"));

        // Act
        boolean result = redisHealthCheckService.isRedisAvailable();

        // Assert
        assertFalse(result);
        verify(stringRedisTemplate).execute(any(RedisCallback.class));
    }

    @Test
    void testIsRedisAvailable_WrongResponse() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenReturn("WRONG");

        // Act
        boolean result = redisHealthCheckService.isRedisAvailable();

        // Assert
        assertFalse(result);
        verify(stringRedisTemplate).execute(any(RedisCallback.class));
    }

    @Test
    void testGetRedisServerInfo_Success() {
        // Arrange
        String mockInfoResponse = "# Server\r\nredis_version:6.2.6\r\nconnected_clients:10\r\n# Memory\r\nused_memory_human:1.5M\r\n";
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenReturn(mockInfoResponse);

        // Act
        Map<String, String> result = redisHealthCheckService.getRedisServerInfo();

        // Assert
        assertNotNull(result);
        assertTrue(result.containsKey("redis_version"));
        assertEquals("6.2.6", result.get("redis_version"));
        assertTrue(result.containsKey("connected_clients"));
        assertEquals("10", result.get("connected_clients"));
        assertTrue(result.containsKey("used_memory_human"));
        assertEquals("1.5M", result.get("used_memory_human"));
        verify(stringRedisTemplate).execute(any(RedisCallback.class));
    }

    @Test
    void testGetRedisServerInfo_Exception() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenThrow(new RuntimeException("Connection failed"));

        // Act
        Map<String, String> result = redisHealthCheckService.getRedisServerInfo();

        // Assert
        assertNotNull(result);
        assertTrue(result.containsKey("error"));
        assertEquals("Connection failed", result.get("error"));
        verify(stringRedisTemplate).execute(any(RedisCallback.class));
    }

    @Test
    void testGetConnectionPoolStats() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenReturn("PONG");

        // Act
        Map<String, Object> result = redisHealthCheckService.getConnectionPoolStats();

        // Assert
        assertNotNull(result);
        assertTrue(result.containsKey("connected"));
        assertTrue(result.containsKey("timestamp"));
        assertTrue((Boolean) result.get("connected"));
    }

    @Test
    void testPerformHealthCheck_AllTestsPass() {
        // Arrange
        // Mock ping response
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenAnswer(invocation -> {
            RedisCallback<?> callback = invocation.getArgument(0);
            // For ping test
            if (callback.toString().contains("ping") || true) { // Simplified check
                return "PONG";
            }
            return null;
        });

        // Mock set/get operations
        when(stringRedisTemplate.opsForValue()).thenReturn(mock(org.springframework.data.redis.core.ValueOperations.class));
        when(stringRedisTemplate.opsForValue().get(anyString())).thenReturn("test_value");
        when(stringRedisTemplate.delete(anyString())).thenReturn(true);
        when(stringRedisTemplate.convertAndSend(anyString(), anyString())).thenReturn(0L);

        // Act
        RedisHealthCheckService.HealthCheckResult result = redisHealthCheckService.performHealthCheck();

        // Assert
        assertNotNull(result);
        assertEquals(RedisHealthCheckService.HealthStatus.HEALTHY, result.getOverallStatus());
        assertNotNull(result.getTimestamp());
        assertTrue(result.getResponseTimeMs() >= 0);
        assertNotNull(result.getDetails());
    }

    @Test
    void testPerformHealthCheck_ConnectivityFails() {
        // Arrange
        when(stringRedisTemplate.execute(any(RedisCallback.class))).thenThrow(new RuntimeException("Connection failed"));

        // Act
        RedisHealthCheckService.HealthCheckResult result = redisHealthCheckService.performHealthCheck();

        // Assert
        assertNotNull(result);
        assertEquals(RedisHealthCheckService.HealthStatus.UNHEALTHY, result.getOverallStatus());
        assertTrue(result.getDetails().containsKey("error"));
        assertEquals("All Redis health checks passed", result.getDetails().get("message"));
    }
}