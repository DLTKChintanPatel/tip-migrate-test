package com.tip.security.audit;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

/**
 * Represents a security event for audit logging purposes.
 * Contains all necessary information for security monitoring,
 * compliance reporting, and incident response.
 */
public class SecurityEvent {
    
    private final String eventId;
    private final LocalDateTime timestamp;
    private final SecurityEventType eventType;
    private final SecuritySeverity severity;
    private final String userId;
    private final String moduleType;
    private final String sessionId;
    private final String ipAddress;
    private final String userAgent;
    private final String message;
    private final Map<String, Object> details;
    private final Exception exception;
    private final long duration;
    private final boolean success;
    private final boolean complianceRelevant;
    
    private SecurityEvent(Builder builder) {
        this.eventId = builder.eventId != null ? builder.eventId : UUID.randomUUID().toString();
        this.timestamp = builder.timestamp != null ? builder.timestamp : LocalDateTime.now();
        this.eventType = builder.eventType;
        this.severity = builder.severity;
        this.userId = builder.userId;
        this.moduleType = builder.moduleType;
        this.sessionId = builder.sessionId;
        this.ipAddress = builder.ipAddress;
        this.userAgent = builder.userAgent;
        this.message = builder.message;
        this.details = builder.details;
        this.exception = builder.exception;
        this.duration = builder.duration;
        this.success = builder.success;
        this.complianceRelevant = builder.complianceRelevant;
    }
    
    public static Builder builder() {
        return new Builder();
    }
    
    // Getters
    public String getEventId() { return eventId; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public SecurityEventType getEventType() { return eventType; }
    public SecuritySeverity getSeverity() { return severity; }
    public String getUserId() { return userId; }
    public String getModuleType() { return moduleType; }
    public String getSessionId() { return sessionId; }
    public String getIpAddress() { return ipAddress; }
    public String getUserAgent() { return userAgent; }
    public String getMessage() { return message; }
    public Map<String, Object> getDetails() { return details; }
    public Exception getException() { return exception; }
    public long getDuration() { return duration; }
    public boolean isSuccess() { return success; }
    public boolean isComplianceRelevant() { return complianceRelevant; }
    
    public static class Builder {
        private String eventId;
        private LocalDateTime timestamp;
        private SecurityEventType eventType;
        private SecuritySeverity severity;
        private String userId;
        private String moduleType;
        private String sessionId;
        private String ipAddress;
        private String userAgent;
        private String message;
        private Map<String, Object> details;
        private Exception exception;
        private long duration;
        private boolean success;
        private boolean complianceRelevant;
        
        public Builder eventId(String eventId) {
            this.eventId = eventId;
            return this;
        }
        
        public Builder timestamp(LocalDateTime timestamp) {
            this.timestamp = timestamp;
            return this;
        }
        
        public Builder eventType(SecurityEventType eventType) {
            this.eventType = eventType;
            return this;
        }
        
        public Builder severity(SecuritySeverity severity) {
            this.severity = severity;
            return this;
        }
        
        public Builder userId(String userId) {
            this.userId = userId;
            return this;
        }
        
        public Builder moduleType(String moduleType) {
            this.moduleType = moduleType;
            return this;
        }
        
        public Builder sessionId(String sessionId) {
            this.sessionId = sessionId;
            return this;
        }
        
        public Builder ipAddress(String ipAddress) {
            this.ipAddress = ipAddress;
            return this;
        }
        
        public Builder userAgent(String userAgent) {
            this.userAgent = userAgent;
            return this;
        }
        
        public Builder message(String message) {
            this.message = message;
            return this;
        }
        
        public Builder details(Map<String, Object> details) {
            this.details = details;
            return this;
        }
        
        public Builder exception(Exception exception) {
            this.exception = exception;
            return this;
        }
        
        public Builder duration(long duration) {
            this.duration = duration;
            return this;
        }
        
        public Builder success(boolean success) {
            this.success = success;
            return this;
        }
        
        public Builder complianceRelevant(boolean complianceRelevant) {
            this.complianceRelevant = complianceRelevant;
            return this;
        }
        
        public SecurityEvent build() {
            return new SecurityEvent(this);
        }
    }
    
    @Override
    public String toString() {
        return "SecurityEvent{" +
                "eventId='" + eventId + '\'' +
                ", timestamp=" + timestamp +
                ", eventType=" + eventType +
                ", severity=" + severity +
                ", userId='" + userId + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", message='" + message + '\'' +
                ", success=" + success +
                '}';
    }
}