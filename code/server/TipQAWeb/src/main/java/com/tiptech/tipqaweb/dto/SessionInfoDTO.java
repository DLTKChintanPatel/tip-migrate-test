// LINT_TAG 6F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E6F8A
package com.tiptech.tipqaweb.dto;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * DTO containing information about an active session
 */
public class SessionInfoDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private String sessionId;
    private String userId;
    private String userName;
    private String browserTabId;
    private LocalDateTime startTime;
    private LocalDateTime lastActivity;
    private boolean isCurrentUser;
    private String ipAddress;
    private String userAgent;
    private String phase; // Current phase/step the user is working on
    private boolean isEditing; // Whether user is actively editing
    
    public SessionInfoDTO() {
        // Default constructor
    }
    
    public SessionInfoDTO(String sessionId, String userId, String userName, String browserTabId) {
        this.sessionId = sessionId;
        this.userId = userId;
        this.userName = userName;
        this.browserTabId = browserTabId;
        this.startTime = LocalDateTime.now();
        this.lastActivity = LocalDateTime.now();
    }
    
    // Getters and Setters
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getUserId() {
        return userId;
    }
    
    public void setUserId(String userId) {
        this.userId = userId;
    }
    
    public String getUserName() {
        return userName;
    }
    
    public void setUserName(String userName) {
        this.userName = userName;
    }
    
    public String getBrowserTabId() {
        return browserTabId;
    }
    
    public void setBrowserTabId(String browserTabId) {
        this.browserTabId = browserTabId;
    }
    
    public LocalDateTime getStartTime() {
        return startTime;
    }
    
    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }
    
    public LocalDateTime getLastActivity() {
        return lastActivity;
    }
    
    public void setLastActivity(LocalDateTime lastActivity) {
        this.lastActivity = lastActivity;
    }
    
    public boolean isCurrentUser() {
        return isCurrentUser;
    }
    
    public void setCurrentUser(boolean currentUser) {
        isCurrentUser = currentUser;
    }
    
    public String getIpAddress() {
        return ipAddress;
    }
    
    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }
    
    public String getUserAgent() {
        return userAgent;
    }
    
    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }
    
    public String getPhase() {
        return phase;
    }
    
    public void setPhase(String phase) {
        this.phase = phase;
    }
    
    public boolean isEditing() {
        return isEditing;
    }
    
    public void setEditing(boolean editing) {
        isEditing = editing;
    }
    
    @Override
    public String toString() {
        return "SessionInfoDTO{" +
                "sessionId='" + sessionId + '\'' +
                ", userId='" + userId + '\'' +
                ", userName='" + userName + '\'' +
                ", browserTabId='" + browserTabId + '\'' +
                ", startTime=" + startTime +
                ", lastActivity=" + lastActivity +
                ", isCurrentUser=" + isCurrentUser +
                ", phase='" + phase + '\'' +
                ", isEditing=" + isEditing +
                '}';
    }
}