// LINT_TAG 2E4A6B8C9D1F3E5A7B9C0D2E4F6A8B0C2D4E6F8A0B2C4D6E8F0A2B4C6D8E0F2A
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * DTO for Multi-Session Detection requests
 */
public class MultiSessionDetectionDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private Long recordId;
    private String moduleCode;
    private String userId;
    private String sessionId;
    private String businessUnit;
    private String browserTabId;
    private LocalDateTime lastModifiedTime;
    private String action; // REGISTER, UNREGISTER, CHECK_CONFLICT, UPDATE_ACTIVITY
    
    public MultiSessionDetectionDTO() {
        // Default constructor
    }
    
    public MultiSessionDetectionDTO(Long recordId, String moduleCode, String userId, 
                                   String sessionId, String businessUnit, String browserTabId) {
        this.recordId = recordId;
        this.moduleCode = moduleCode;
        this.userId = userId;
        this.sessionId = sessionId;
        this.businessUnit = businessUnit;
        this.browserTabId = browserTabId;
    }
    
    public boolean validate() {
        return recordId != null && 
               !StringHelper.isNullOrEmpty(moduleCode) && 
               !StringHelper.isNullOrEmpty(userId) && 
               !StringHelper.isNullOrEmpty(sessionId) && 
               !StringHelper.isNullOrEmpty(businessUnit);
    }
    
    // Getters and Setters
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
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getBrowserTabId() {
        return browserTabId;
    }
    
    public void setBrowserTabId(String browserTabId) {
        this.browserTabId = browserTabId;
    }
    
    public LocalDateTime getLastModifiedTime() {
        return lastModifiedTime;
    }
    
    public void setLastModifiedTime(LocalDateTime lastModifiedTime) {
        this.lastModifiedTime = lastModifiedTime;
    }
    
    public String getAction() {
        return action;
    }
    
    public void setAction(String action) {
        this.action = action;
    }
    
    @Override
    public String toString() {
        return "MultiSessionDetectionDTO{" +
                "recordId=" + recordId +
                ", moduleCode='" + moduleCode + '\'' +
                ", userId='" + userId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", browserTabId='" + browserTabId + '\'' +
                ", lastModifiedTime=" + lastModifiedTime +
                ", action='" + action + '\'' +
                '}';
    }
}