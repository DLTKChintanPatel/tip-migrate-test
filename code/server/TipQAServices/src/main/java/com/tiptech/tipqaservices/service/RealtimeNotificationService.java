package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.notification.NotificationDTO;
import com.tiptech.tipqaservices.dto.notification.NotificationPriority;
import com.tiptech.tipqaservices.dto.notification.NotificationType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class RealtimeNotificationService {
    
    private static final Logger logger = LoggerFactory.getLogger(RealtimeNotificationService.class);
    private static final String LOCK_RECORD_CHANNEL = "lock_record";
    private static final String NOTIFICATION_CHANNEL = "notifications";
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    @Autowired
    private NotificationPersistenceService notificationPersistenceService;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    public void publishLockConflictNotification(String recordId, String recordType, String conflictingUserId, String currentUserId) {
        NotificationDTO notification = NotificationDTO.builder()
            .id(UUID.randomUUID().toString())
            .type(NotificationType.LOCK_CONFLICT)
            .priority(NotificationPriority.HIGH)
            .title("Record Lock Conflict")
            .message(String.format("User %s is currently editing this %s. Please refresh to see latest changes.", conflictingUserId, recordType))
            .targetUserId(currentUserId)
            .recordId(recordId)
            .recordType(recordType)
            .timestamp(LocalDateTime.now())
            .requiresAcknowledgment(true)
            .build();
            
        publishNotification(notification);
    }
    
    public void publishRefreshRequiredNotification(String recordId, String recordType, String userId) {
        NotificationDTO notification = NotificationDTO.builder()
            .id(UUID.randomUUID().toString())
            .type(NotificationType.REFRESH_REQUIRED)
            .priority(NotificationPriority.MEDIUM)
            .title("Refresh Required")
            .message(String.format("This %s has been updated by another user. Please refresh your screen before making changes.", recordType))
            .targetUserId(userId)
            .recordId(recordId)
            .recordType(recordType)
            .timestamp(LocalDateTime.now())
            .requiresAcknowledgment(true)
            .build();
            
        publishNotification(notification);
    }
    
    public void publishConcurrentEditingWarning(String recordId, String recordType, String editingUserId, String[] affectedUserIds) {
        for (String userId : affectedUserIds) {
            if (!userId.equals(editingUserId)) {
                NotificationDTO notification = NotificationDTO.builder()
                    .id(UUID.randomUUID().toString())
                    .type(NotificationType.CONCURRENT_EDITING)
                    .priority(NotificationPriority.MEDIUM)
                    .title("Concurrent Editing Detected")
                    .message(String.format("User %s is currently editing this %s. Your changes may conflict.", editingUserId, recordType))
                    .targetUserId(userId)
                    .recordId(recordId)
                    .recordType(recordType)
                    .timestamp(LocalDateTime.now())
                    .requiresAcknowledgment(false)
                    .build();
                    
                publishNotification(notification);
            }
        }
    }
    
    public void publishRecordLockEvent(String recordId, String recordType, String userId, boolean isLocked) {
        try {
            LockEventMessage lockEvent = new LockEventMessage(recordId, recordType, userId, isLocked, LocalDateTime.now());
            String message = objectMapper.writeValueAsString(lockEvent);
            redisTemplate.convertAndSend(LOCK_RECORD_CHANNEL, message);
            logger.info("Published lock event for record {} by user {}: {}", recordId, userId, isLocked ? "LOCKED" : "UNLOCKED");
        } catch (JsonProcessingException e) {
            logger.error("Error publishing lock event", e);
        }
    }
    
    private void publishNotification(NotificationDTO notification) {
        try {
            // Persist notification for tracking and acknowledgment
            notificationPersistenceService.saveNotification(notification);
            
            // Publish to Redis for real-time delivery
            String message = objectMapper.writeValueAsString(notification);
            redisTemplate.convertAndSend(NOTIFICATION_CHANNEL, message);
            
            logger.info("Published notification {} to user {}: {}", 
                notification.getId(), notification.getTargetUserId(), notification.getTitle());
        } catch (Exception e) {
            logger.error("Error publishing notification", e);
        }
    }
    
    public void acknowledgeNotification(String notificationId, String userId) {
        try {
            notificationPersistenceService.acknowledgeNotification(notificationId, userId);
            logger.info("Notification {} acknowledged by user {}", notificationId, userId);
        } catch (Exception e) {
            logger.error("Error acknowledging notification", e);
        }
    }
    
    public static class LockEventMessage {
        private String recordId;
        private String recordType;
        private String userId;
        private boolean isLocked;
        private LocalDateTime timestamp;
        
        public LockEventMessage() {}
        
        public LockEventMessage(String recordId, String recordType, String userId, boolean isLocked, LocalDateTime timestamp) {
            this.recordId = recordId;
            this.recordType = recordType;
            this.userId = userId;
            this.isLocked = isLocked;
            this.timestamp = timestamp;
        }
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public boolean isLocked() { return isLocked; }
        public void setLocked(boolean locked) { isLocked = locked; }
        
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }
}