// LINT_TAG 8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A0B2C4D6E8F0A
package com.tiptech.tipqaweb.dto;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * DTO for Session Conflict Notifications sent via WebSocket
 */
public class SessionConflictNotificationDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private String eventType; // SESSION_REGISTERED, SESSION_UNREGISTERED, CONFLICT_DETECTED, SESSION_ACTIVITY, etc.
    private String userId;
    private String sessionId;
    private String browserTabId;
    private Long recordId;
    private String moduleCode;
    private String businessUnit;
    private String message;
    private LocalDateTime timestamp;
    private Map<String, Object> conflictDetails;
    private String severity; // INFO, WARNING, ERROR
    private String recommendedAction;
    private boolean requiresUserAction;
    
    public SessionConflictNotificationDTO() {
        this.timestamp = LocalDateTime.now();
        this.severity = "INFO";
        this.requiresUserAction = false;
    }
    
    // Getters and Setters
    public String getEventType() {
        return eventType;
    }
    
    public void setEventType(String eventType) {
        this.eventType = eventType;
    }
    
    public String getUserId() {
        return userId;
    }
    
    public void setUserId(String userId) {
        this.userId = userId;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getBrowserTabId() {
        return browserTabId;
    }
    
    public void setBrowserTabId(String browserTabId) {
        this.browserTabId = browserTabId;
    }
    
    public Long getRecordId() {
        return recordId;
    }
    
    public void setRecordId(Long recordId) {
        this.recordId = recordId;
    }
    
    public String getModuleCode() {
        return moduleCode;
    }
    
    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public Map<String, Object> getConflictDetails() {
        return conflictDetails;
    }
    
    public void setConflictDetails(Map<String, Object> conflictDetails) {
        this.conflictDetails = conflictDetails;
    }
    
    public String getSeverity() {
        return severity;
    }
    
    public void setSeverity(String severity) {
        this.severity = severity;
    }
    
    public String getRecommendedAction() {
        return recommendedAction;
    }
    
    public void setRecommendedAction(String recommendedAction) {
        this.recommendedAction = recommendedAction;
    }
    
    public boolean isRequiresUserAction() {
        return requiresUserAction;
    }
    
    public void setRequiresUserAction(boolean requiresUserAction) {
        this.requiresUserAction = requiresUserAction;
    }
    
    @Override
    public String toString() {
        return "SessionConflictNotificationDTO{" +
                "eventType='" + eventType + '\'' +
                ", userId='" + userId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", browserTabId='" + browserTabId + '\'' +
                ", recordId=" + recordId +
                ", moduleCode='" + moduleCode + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", message='" + message + '\'' +
                ", timestamp=" + timestamp +
                ", severity='" + severity + '\'' +
                ", requiresUserAction=" + requiresUserAction +
                '}';
    }
}