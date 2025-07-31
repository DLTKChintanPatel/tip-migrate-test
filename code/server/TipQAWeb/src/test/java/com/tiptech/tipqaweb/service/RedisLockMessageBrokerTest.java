package com.tiptech.tipqaweb.service;

import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RedisLockMessageBrokerTest {

    @Mock
    private RedisTemplate<String, Object> redisTemplate;
    
    @Mock
    private RedisMessageListenerContainer messageListenerContainer;
    
    @Mock
    private SimpMessagingTemplate messagingTemplate;
    
    private RedisLockMessageBroker redisLockMessageBroker;
    
    @BeforeEach
    void setUp() {
        redisLockMessageBroker = new RedisLockMessageBroker();
        ReflectionTestUtils.setField(redisLockMessageBroker, "redisTemplate", redisTemplate);
        ReflectionTestUtils.setField(redisLockMessageBroker, "messageListenerContainer", messageListenerContainer);
        ReflectionTestUtils.setField(redisLockMessageBroker, "messagingTemplate", messagingTemplate);
        ReflectionTestUtils.setField(redisLockMessageBroker, "serverInstanceId", "test-server-123");
    }
    
    @Test
    void testPublishLockEvent_Success() {
        // Arrange
        String moduleCode = "NC";
        Long lockSN = 12345L;
        String businessUnit = "MAIN";
        RecordLockStatusDTO lockStatus = createTestLockStatus();
        
        // Act
        redisLockMessageBroker.publishLockEvent(moduleCode, lockSN, businessUnit, lockStatus);
        
        // Assert
        verify(redisTemplate, times(1)).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testHandleLockMessage_FromDifferentServer() throws Exception {
        // Arrange
        String messageJson = "{"
            + "\"moduleCode\":\"NC\","
            + "\"lockSN\":12345,"
            + "\"businessUnit\":\"MAIN\","
            + "\"serverInstanceId\":\"different-server\","
            + "\"timestamp\":\"2025-07-30T14:30:00.000+00:00\","
            + "\"lockStatus\":{"
                + "\"isLocked\":true,"
                + "\"lockedBy\":\"user123\""
            + "}"
        + "}";
        
        // Act
        redisLockMessageBroker.handleLockMessage(messageJson);
        
        // Assert
        verify(messagingTemplate, times(1)).convertAndSend(eq("/topics/NC12345MAIN"), any());
    }
    
    @Test
    void testHandleLockMessage_FromSameServer() throws Exception {
        // Arrange
        String messageJson = "{"
            + "\"moduleCode\":\"NC\","
            + "\"lockSN\":12345,"
            + "\"businessUnit\":\"MAIN\","
            + "\"serverInstanceId\":\"test-server-123\","
            + "\"timestamp\":\"2025-07-30T14:30:00.000+00:00\","
            + "\"lockStatus\":{"
                + "\"isLocked\":true,"
                + "\"lockedBy\":\"user123\""
            + "}"
        + "}";
        
        // Act
        redisLockMessageBroker.handleLockMessage(messageJson);
        
        // Assert - Should not forward message from same server
        verify(messagingTemplate, never()).convertAndSend(anyString(), any());
    }
    
    @Test
    void testIsRedisHealthy_Success() {
        // Arrange
        when(redisTemplate.opsForValue()).thenReturn(mock(org.springframework.data.redis.core.ValueOperations.class));
        
        // Act
        boolean isHealthy = redisLockMessageBroker.isRedisHealthy();
        
        // Assert
        assertTrue(isHealthy);
        verify(redisTemplate.opsForValue(), times(1)).set(anyString(), eq("OK"));
    }
    
    @Test
    void testIsRedisHealthy_Failure() {
        // Arrange
        when(redisTemplate.opsForValue()).thenThrow(new RuntimeException("Redis connection failed"));
        
        // Act
        boolean isHealthy = redisLockMessageBroker.isRedisHealthy();
        
        // Assert
        assertFalse(isHealthy);
    }
    
    @Test
    void testGetActiveServerCount() {
        // Act
        int count = redisLockMessageBroker.getActiveServerCount();
        
        // Assert
        assertTrue(count >= 0);
    }
    
    @Test
    void testHandleHeartbeat_ActiveStatus() throws Exception {
        // Arrange
        String heartbeatJson = "{"
            + "\"serverInstanceId\":\"server-456\","
            + "\"timestamp\":\"2025-07-30T14:30:00.000+00:00\","
            + "\"status\":\"ACTIVE\""
        + "}";
        
        // Act
        redisLockMessageBroker.handleHeartbeat(heartbeatJson);
        
        // Assert
        assertEquals(1, redisLockMessageBroker.getActiveServerCount());
    }
    
    @Test
    void testHandleHeartbeat_ShutdownStatus() throws Exception {
        // Arrange - First add a server
        String activeHeartbeat = "{"
            + "\"serverInstanceId\":\"server-456\","
            + "\"timestamp\":\"2025-07-30T14:30:00.000+00:00\","
            + "\"status\":\"ACTIVE\""
        + "}";
        redisLockMessageBroker.handleHeartbeat(activeHeartbeat);
        
        String shutdownHeartbeat = "{"
            + "\"serverInstanceId\":\"server-456\","
            + "\"timestamp\":\"2025-07-30T14:30:00.000+00:00\","
            + "\"status\":\"SHUTDOWN\""
        + "}";
        
        // Act
        redisLockMessageBroker.handleHeartbeat(shutdownHeartbeat);
        
        // Assert
        assertEquals(0, redisLockMessageBroker.getActiveServerCount());
    }
    
    private RecordLockStatusDTO createTestLockStatus() {
        RecordLockStatusDTO lockStatus = new RecordLockStatusDTO();
        lockStatus.setLockSN(12345L);
        lockStatus.setModuleCode("NC");
        lockStatus.setLockedBy("user123");
        lockStatus.setLockDate(new Date());
        lockStatus.setIsLocked(true);
        return lockStatus;
    }
}