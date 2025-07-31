package com.tiptech.tipqaservices.dto.notification;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class NotificationDTO {
    
    private String id;
    private NotificationType type;
    private NotificationPriority priority;
    private String title;
    private String message;
    private String targetUserId;
    private String recordId;
    private String recordType;
    
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime timestamp;
    
    private boolean requiresAcknowledgment;
    private NotificationStatus status;
    
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime acknowledgedTimestamp;
    
    private String acknowledgedBy;
    
    // Builder pattern
    public static Builder builder() {
        return new Builder();
    }
    
    public static class Builder {
        private NotificationDTO notification = new NotificationDTO();
        
        public Builder id(String id) {
            notification.id = id;
            return this;
        }
        
        public Builder type(NotificationType type) {
            notification.type = type;
            return this;
        }
        
        public Builder priority(NotificationPriority priority) {
            notification.priority = priority;
            return this;
        }
        
        public Builder title(String title) {
            notification.title = title;
            return this;
        }
        
        public Builder message(String message) {
            notification.message = message;
            return this;
        }
        
        public Builder targetUserId(String targetUserId) {
            notification.targetUserId = targetUserId;
            return this;
        }
        
        public Builder recordId(String recordId) {
            notification.recordId = recordId;
            return this;
        }
        
        public Builder recordType(String recordType) {
            notification.recordType = recordType;
            return this;
        }
        
        public Builder timestamp(LocalDateTime timestamp) {
            notification.timestamp = timestamp;
            return this;
        }
        
        public Builder requiresAcknowledgment(boolean requiresAcknowledgment) {
            notification.requiresAcknowledgment = requiresAcknowledgment;
            return this;
        }
        
        public Builder status(NotificationStatus status) {
            notification.status = status;
            return this;
        }
        
        public Builder acknowledgedTimestamp(LocalDateTime acknowledgedTimestamp) {
            notification.acknowledgedTimestamp = acknowledgedTimestamp;
            return this;
        }
        
        public Builder acknowledgedBy(String acknowledgedBy) {
            notification.acknowledgedBy = acknowledgedBy;
            return this;
        }
        
        public NotificationDTO build() {
            return notification;
        }
    }
    
    // Default constructor
    public NotificationDTO() {}
    
    // Getters and setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public NotificationType getType() { return type; }
    public void setType(NotificationType type) { this.type = type; }
    
    public NotificationPriority getPriority() { return priority; }
    public void setPriority(NotificationPriority priority) { this.priority = priority; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public String getTargetUserId() { return targetUserId; }
    public void setTargetUserId(String targetUserId) { this.targetUserId = targetUserId; }
    
    public String getRecordId() { return recordId; }
    public void setRecordId(String recordId) { this.recordId = recordId; }
    
    public String getRecordType() { return recordType; }
    public void setRecordType(String recordType) { this.recordType = recordType; }
    
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    
    public boolean isRequiresAcknowledgment() { return requiresAcknowledgment; }
    public void setRequiresAcknowledgment(boolean requiresAcknowledgment) { this.requiresAcknowledgment = requiresAcknowledgment; }
    
    public NotificationStatus getStatus() { return status; }
    public void setStatus(NotificationStatus status) { this.status = status; }
    
    public LocalDateTime getAcknowledgedTimestamp() { return acknowledgedTimestamp; }
    public void setAcknowledgedTimestamp(LocalDateTime acknowledgedTimestamp) { this.acknowledgedTimestamp = acknowledgedTimestamp; }
    
    public String getAcknowledgedBy() { return acknowledgedBy; }
    public void setAcknowledgedBy(String acknowledgedBy) { this.acknowledgedBy = acknowledgedBy; }
}