// LINT_TAG 4F6A8B0C2D4E6F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.Serializable;
import java.util.List;
import java.util.Map;

/**
 * DTO for Session Status responses
 */
public class SessionStatusDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private boolean success;
    private String message;
    private EnumTypes.MESSAGE_TYPE messageType;
    private boolean hasConflicts;
    private List<SessionInfoDTO> activeSessions;
    private Map<String, Object> conflictDetails;
    private String recommendedAction;
    private boolean requiresRefresh;
    private int totalSessions;
    private int userSessions; // Sessions for the same user
    private int otherUserSessions; // Sessions for different users
    
    public SessionStatusDTO() {
        this.success = true;
        this.messageType = EnumTypes.MESSAGE_TYPE.SUCCESS;
        this.hasConflicts = false;
        this.requiresRefresh = false;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public EnumTypes.MESSAGE_TYPE getMessageType() {
        return messageType;
    }
    
    public void setMessageType(EnumTypes.MESSAGE_TYPE messageType) {
        this.messageType = messageType;
    }
    
    public boolean hasConflicts() {
        return hasConflicts;
    }
    
    public void setHasConflicts(boolean hasConflicts) {
        this.hasConflicts = hasConflicts;
    }
    
    public List<SessionInfoDTO> getActiveSessions() {
        return activeSessions;
    }
    
    public void setActiveSessions(List<SessionInfoDTO> activeSessions) {
        this.activeSessions = activeSessions;
        if (activeSessions != null) {
            this.totalSessions = activeSessions.size();
        }
    }
    
    public Map<String, Object> getConflictDetails() {
        return conflictDetails;
    }
    
    public void setConflictDetails(Map<String, Object> conflictDetails) {
        this.conflictDetails = conflictDetails;
    }
    
    public String getRecommendedAction() {
        return recommendedAction;
    }
    
    public void setRecommendedAction(String recommendedAction) {
        this.recommendedAction = recommendedAction;
    }
    
    public boolean isRequiresRefresh() {
        return requiresRefresh;
    }
    
    public void setRequiresRefresh(boolean requiresRefresh) {
        this.requiresRefresh = requiresRefresh;
    }
    
    public int getTotalSessions() {
        return totalSessions;
    }
    
    public void setTotalSessions(int totalSessions) {
        this.totalSessions = totalSessions;
    }
    
    public int getUserSessions() {
        return userSessions;
    }
    
    public void setUserSessions(int userSessions) {
        this.userSessions = userSessions;
    }
    
    public int getOtherUserSessions() {
        return otherUserSessions;
    }
    
    public void setOtherUserSessions(int otherUserSessions) {
        this.otherUserSessions = otherUserSessions;
    }
    
    @Override
    public String toString() {
        return "SessionStatusDTO{" +
                "success=" + success +
                ", message='" + message + '\'' +
                ", messageType=" + messageType +
                ", hasConflicts=" + hasConflicts +
                ", totalSessions=" + totalSessions +
                ", userSessions=" + userSessions +
                ", otherUserSessions=" + otherUserSessions +
                ", requiresRefresh=" + requiresRefresh +
                '}';
    }
}