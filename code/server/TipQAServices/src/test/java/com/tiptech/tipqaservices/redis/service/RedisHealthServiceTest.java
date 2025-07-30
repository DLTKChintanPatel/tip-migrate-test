package com.tiptech.tipqaservices.redis.service;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.Mock;
import org.mockito.junit.MockitoJUnitRunner;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.data.redis.core.HashOperations;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import static org.junit.Assert.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@RunWith(MockitoJUnitRunner.class)
public class RedisHealthServiceTest {
    
    @Mock
    private RedisTemplate<String, Object> redisTemplate;
    
    @Mock
    private RedisConnectionFactory connectionFactory;
    
    @Mock
    private RedisLockEventService lockEventService;
    
    @Mock
    private ValueOperations<String, Object> valueOperations;
    
    @Mock
    private HashOperations<String, Object, Object> hashOperations;
    
    private RedisHealthService healthService;
    
    @Before
    public void setUp() {
        healthService = new RedisHealthService();
        ReflectionTestUtils.setField(healthService, "redisTemplate", redisTemplate);
        ReflectionTestUtils.setField(healthService, "connectionFactory", connectionFactory);
        ReflectionTestUtils.setField(healthService, "lockEventService", lockEventService);
        
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
        when(redisTemplate.opsForHash()).thenReturn(hashOperations);
    }
    
    @Test
    public void testHealthStatusWhenRedisIsUp() {
        // Mock successful Redis operations
        doNothing().when(valueOperations).set(anyString(), any(), anyLong(), any());
        when(valueOperations.get(anyString())).thenReturn("test-123");
        when(redisTemplate.delete(anyString())).thenReturn(true);
        when(lockEventService.isConnected()).thenReturn(true);
        when(lockEventService.getActiveLocks()).thenReturn(Set.of("record-1", "record-2"));
        
        doNothing().when(hashOperations).putAll(anyString(), any(Map.class));
        Map<Object, Object> testData = new HashMap<>();
        testData.put("test", "cache-operation");
        testData.put("timestamp", "2023-01-01T12:00:00");
        when(hashOperations.entries(anyString())).thenReturn(testData);
        
        RedisHealthService.RedisHealthStatus status = healthService.getHealthStatus();
        
        assertNotNull(status);
        assertEquals(RedisHealthService.HealthStatus.UP, status.getOverallStatus());
        assertEquals(RedisHealthService.HealthStatus.UP, status.getConnectionStatus());
        assertEquals(RedisHealthService.HealthStatus.UP, status.getPubSubStatus());
        assertEquals(RedisHealthService.HealthStatus.UP, status.getCacheStatus());
        assertEquals(2, status.getActiveLocks());
        assertNotNull(status.getTimestamp());
    }
    
    @Test
    public void testHealthStatusWhenRedisIsDown() {
        // Mock failed Redis operations
        when(valueOperations.get(anyString())).thenThrow(new RuntimeException("Connection failed"));
        when(lockEventService.isConnected()).thenReturn(false);
        when(lockEventService.getActiveLocks()).thenReturn(Set.of());
        
        RedisHealthService.RedisHealthStatus status = healthService.getHealthStatus();
        
        assertNotNull(status);
        assertEquals(RedisHealthService.HealthStatus.DOWN, status.getOverallStatus());
        assertEquals(RedisHealthService.HealthStatus.DOWN, status.getConnectionStatus());
        assertNotNull(status.getErrorMessage());
    }
    
    @Test
    public void testHealthStatusWhenPartiallyDegraded() {
        // Mock connection working but pub/sub failing
        doNothing().when(valueOperations).set(anyString(), any(), anyLong(), any());
        when(valueOperations.get(anyString())).thenReturn("test-123");
        when(redisTemplate.delete(anyString())).thenReturn(true);
        when(lockEventService.isConnected()).thenReturn(false); // Pub/sub failing
        when(lockEventService.getActiveLocks()).thenReturn(Set.of());
        
        doNothing().when(hashOperations).putAll(anyString(), any(Map.class));
        Map<Object, Object> testData = new HashMap<>();
        testData.put("test", "cache-operation");
        testData.put("timestamp", "2023-01-01T12:00:00");
        when(hashOperations.entries(anyString())).thenReturn(testData);
        
        RedisHealthService.RedisHealthStatus status = healthService.getHealthStatus();
        
        assertNotNull(status);
        assertEquals(RedisHealthService.HealthStatus.DEGRADED, status.getOverallStatus());
        assertEquals(RedisHealthService.HealthStatus.UP, status.getConnectionStatus());
        assertEquals(RedisHealthService.HealthStatus.DOWN, status.getPubSubStatus());
        assertEquals(RedisHealthService.HealthStatus.UP, status.getCacheStatus());
    }
    
    @Test
    public void testRecordMetric() {
        doNothing().when(hashOperations).putAll(anyString(), any(Map.class));
        when(redisTemplate.expire(anyString(), anyLong(), any())).thenReturn(true);
        
        // Should not throw exception
        healthService.recordMetric("test_metric", 42);
        
        verify(hashOperations).putAll(contains("redis:metrics:test_metric"), any(Map.class));
        verify(redisTemplate).expire(anyString(), eq(24L), any());
    }
    
    @Test
    public void testGetMetric() {
        Map<Object, Object> metricData = new HashMap<>();
        metricData.put("value", 42);
        metricData.put("timestamp", "2023-01-01T12:00:00");
        
        when(hashOperations.entries(anyString())).thenReturn(metricData);
        
        Map<String, Object> result = healthService.getMetric("test_metric");
        
        assertNotNull(result);
        assertEquals(42, result.get("value"));
        assertEquals("2023-01-01T12:00:00", result.get("timestamp"));
    }
    
    @Test
    public void testGetMetricNotFound() {
        when(hashOperations.entries(anyString())).thenReturn(new HashMap<>());
        
        Map<String, Object> result = healthService.getMetric("nonexistent_metric");
        
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
    
    @Test
    public void testRecordMetricWithException() {
        doThrow(new RuntimeException("Redis error")).when(hashOperations).putAll(anyString(), any(Map.class));
        
        // Should not throw exception, should handle gracefully
        healthService.recordMetric("test_metric", 42);
        
        // Verify that the method completes without throwing
        assertTrue(true);
    }
}