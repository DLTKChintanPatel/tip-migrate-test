package com.tiptech.tipqaservices.service;

import com.tiptech.tipqaservices.dto.notification.NotificationDTO;
import com.tiptech.tipqaservices.dto.notification.NotificationPriority;
import com.tiptech.tipqaservices.dto.notification.NotificationType;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.RedisTemplate;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RealtimeNotificationServiceTest {
    
    @Mock
    private RedisTemplate<String, Object> redisTemplate;
    
    @Mock
    private NotificationPersistenceService notificationPersistenceService;
    
    @InjectMocks
    private RealtimeNotificationService realtimeNotificationService;
    
    @BeforeEach
    void setUp() {
        // Setup any required initialization
    }
    
    @Test
    void testPublishLockConflictNotification() {
        // Given
        String recordId = "NC-123";
        String recordType = "NC";
        String conflictingUserId = "user1";
        String currentUserId = "user2";
        
        // When
        realtimeNotificationService.publishLockConflictNotification(recordId, recordType, conflictingUserId, currentUserId);
        
        // Then
        verify(notificationPersistenceService).saveNotification(any(NotificationDTO.class));
        verify(redisTemplate).convertAndSend(eq("notifications"), anyString());
    }
    
    @Test
    void testPublishRefreshRequiredNotification() {
        // Given
        String recordId = "CA-456";
        String recordType = "CA";
        String userId = "user1";
        
        // When
        realtimeNotificationService.publishRefreshRequiredNotification(recordId, recordType, userId);
        
        // Then
        verify(notificationPersistenceService).saveNotification(any(NotificationDTO.class));
        verify(redisTemplate).convertAndSend(eq("notifications"), anyString());
    }
    
    @Test
    void testPublishConcurrentEditingWarning() {
        // Given
        String recordId = "NC-789";
        String recordType = "NC";
        String editingUserId = "user1";
        String[] affectedUserIds = {"user2", "user3"};
        
        // When
        realtimeNotificationService.publishConcurrentEditingWarning(recordId, recordType, editingUserId, affectedUserIds);
        
        // Then
        // Should create 2 notifications (one for each affected user, excluding the editing user)
        verify(notificationPersistenceService, times(2)).saveNotification(any(NotificationDTO.class));
        verify(redisTemplate, times(2)).convertAndSend(eq("notifications"), anyString());
    }
    
    @Test
    void testPublishRecordLockEvent() {
        // Given
        String recordId = "NC-101";
        String recordType = "NC";
        String userId = "user1";
        boolean isLocked = true;
        
        // When
        realtimeNotificationService.publishRecordLockEvent(recordId, recordType, userId, isLocked);
        
        // Then
        verify(redisTemplate).convertAndSend(eq("lock_record"), anyString());
    }
    
    @Test
    void testAcknowledgeNotification() {
        // Given
        String notificationId = "notification-123";
        String userId = "user1";
        
        // When
        realtimeNotificationService.acknowledgeNotification(notificationId, userId);
        
        // Then
        verify(notificationPersistenceService).acknowledgeNotification(notificationId, userId);
    }
}