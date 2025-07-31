package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.notification.NotificationDTO;
import com.tiptech.tipqaservices.service.NotificationPersistenceService;
import com.tiptech.tipqaservices.service.RealtimeNotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationController.class);
    
    @Autowired
    private NotificationPersistenceService notificationPersistenceService;
    
    @Autowired
    private RealtimeNotificationService realtimeNotificationService;
    
    @GetMapping("/pending")
    public ResponseEntity<List<NotificationDTO>> getPendingNotifications() {
        try {
            String userId = getCurrentUserId();
            List<NotificationDTO> notifications = notificationPersistenceService.getPendingNotifications(userId);
            return ResponseEntity.ok(notifications);
        } catch (Exception e) {
            logger.error("Error retrieving pending notifications", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/history")
    public ResponseEntity<List<NotificationDTO>> getNotificationHistory(
            @RequestParam(defaultValue = "50") int limit) {
        try {
            String userId = getCurrentUserId();
            List<NotificationDTO> notifications = notificationPersistenceService.getNotificationHistory(userId, limit);
            return ResponseEntity.ok(notifications);
        } catch (Exception e) {
            logger.error("Error retrieving notification history", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/{notificationId}/acknowledge")
    public ResponseEntity<Map<String, String>> acknowledgeNotification(@PathVariable String notificationId) {
        try {
            String userId = getCurrentUserId();
            realtimeNotificationService.acknowledgeNotification(notificationId, userId);
            return ResponseEntity.ok(Map.of("status", "acknowledged"));
        } catch (Exception e) {
            logger.error("Error acknowledging notification {}", notificationId, e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/lock-conflict")
    public ResponseEntity<Map<String, String>> reportLockConflict(@RequestBody LockConflictRequest request) {
        try {
            String userId = getCurrentUserId();
            realtimeNotificationService.publishLockConflictNotification(
                request.getRecordId(), 
                request.getRecordType(), 
                request.getConflictingUserId(), 
                userId
            );
            return ResponseEntity.ok(Map.of("status", "notification_sent"));
        } catch (Exception e) {
            logger.error("Error reporting lock conflict", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/refresh-required")
    public ResponseEntity<Map<String, String>> notifyRefreshRequired(@RequestBody RefreshRequiredRequest request) {
        try {
            String userId = getCurrentUserId();
            realtimeNotificationService.publishRefreshRequiredNotification(
                request.getRecordId(), 
                request.getRecordType(), 
                userId
            );
            return ResponseEntity.ok(Map.of("status", "notification_sent"));
        } catch (Exception e) {
            logger.error("Error sending refresh required notification", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/concurrent-editing")
    public ResponseEntity<Map<String, String>> notifyConcurrentEditing(@RequestBody ConcurrentEditingRequest request) {
        try {
            String userId = getCurrentUserId();
            realtimeNotificationService.publishConcurrentEditingWarning(
                request.getRecordId(), 
                request.getRecordType(), 
                userId, 
                request.getAffectedUserIds()
            );
            return ResponseEntity.ok(Map.of("status", "notifications_sent"));
        } catch (Exception e) {
            logger.error("Error sending concurrent editing notifications", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @PostMapping("/lock-event")
    public ResponseEntity<Map<String, String>> publishLockEvent(@RequestBody LockEventRequest request) {
        try {
            String userId = getCurrentUserId();
            realtimeNotificationService.publishRecordLockEvent(
                request.getRecordId(), 
                request.getRecordType(), 
                userId, 
                request.isLocked()
            );
            return ResponseEntity.ok(Map.of("status", "lock_event_published"));
        } catch (Exception e) {
            logger.error("Error publishing lock event", e);
            return ResponseEntity.internalServerError().build();
        }
    }
    
    private String getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication != null ? authentication.getName() : "anonymous";
    }
    
    // Request DTOs
    public static class LockConflictRequest {
        private String recordId;
        private String recordType;
        private String conflictingUserId;
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String getConflictingUserId() { return conflictingUserId; }
        public void setConflictingUserId(String conflictingUserId) { this.conflictingUserId = conflictingUserId; }
    }
    
    public static class RefreshRequiredRequest {
        private String recordId;
        private String recordType;
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
    }
    
    public static class ConcurrentEditingRequest {
        private String recordId;
        private String recordType;
        private String[] affectedUserIds;
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public String[] getAffectedUserIds() { return affectedUserIds; }
        public void setAffectedUserIds(String[] affectedUserIds) { this.affectedUserIds = affectedUserIds; }
    }
    
    public static class LockEventRequest {
        private String recordId;
        private String recordType;
        private boolean locked;
        
        // Getters and setters
        public String getRecordId() { return recordId; }
        public void setRecordId(String recordId) { this.recordId = recordId; }
        
        public String getRecordType() { return recordType; }
        public void setRecordType(String recordType) { this.recordType = recordType; }
        
        public boolean isLocked() { return locked; }
        public void setLocked(boolean locked) { this.locked = locked; }
    }
}