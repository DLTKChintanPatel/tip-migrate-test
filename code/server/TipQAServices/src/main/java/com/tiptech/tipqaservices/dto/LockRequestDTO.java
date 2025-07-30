package com.tiptech.tipqaservices.dto;

import java.io.Serializable;

/**
 * Data Transfer Object for lock acquisition requests.
 * Contains all necessary information to acquire a record lock.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
public class LockRequestDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    private String moduleCode;
    private Long recordSn;
    private String businessUnit;
    private String loginId;
    private String sessionId;
    private String nodeId;
    private Integer timeoutMinutes;
    private String lockType;
    private String clientInfo;
    private String userAgent;
    private boolean forceAcquire;
    private String reason;
    
    public LockRequestDTO() {
        this.timeoutMinutes = 30; // Default timeout
        this.lockType = "EXCLUSIVE"; // Default lock type
        this.forceAcquire = false;
    }
    
    public LockRequestDTO(String moduleCode, Long recordSn, String businessUnit, String loginId) {
        this();
        this.moduleCode = moduleCode;
        this.recordSn = recordSn;
        this.businessUnit = businessUnit;
        this.loginId = loginId;
    }
    
    // Getters and Setters
    
    public String getModuleCode() {
        return moduleCode;
    }
    
    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }
    
    public Long getRecordSn() {
        return recordSn;
    }
    
    public void setRecordSn(Long recordSn) {
        this.recordSn = recordSn;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getLoginId() {
        return loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getNodeId() {
        return nodeId;
    }
    
    public void setNodeId(String nodeId) {
        this.nodeId = nodeId;
    }
    
    public Integer getTimeoutMinutes() {
        return timeoutMinutes;
    }
    
    public void setTimeoutMinutes(Integer timeoutMinutes) {
        this.timeoutMinutes = timeoutMinutes;
    }
    
    public String getLockType() {
        return lockType;
    }
    
    public void setLockType(String lockType) {
        this.lockType = lockType;
    }
    
    public String getClientInfo() {
        return clientInfo;
    }
    
    public void setClientInfo(String clientInfo) {
        this.clientInfo = clientInfo;
    }
    
    public String getUserAgent() {
        return userAgent;
    }
    
    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }
    
    public boolean isForceAcquire() {
        return forceAcquire;
    }
    
    public void setForceAcquire(boolean forceAcquire) {
        this.forceAcquire = forceAcquire;
    }
    
    public String getReason() {
        return reason;
    }
    
    public void setReason(String reason) {
        this.reason = reason;
    }
    
    /**
     * Get unique lock key for this request
     */
    public String getLockKey() {
        return String.format("%s:%s:%s", moduleCode, recordSn, businessUnit);
    }
    
    /**
     * Validate the request
     */
    public boolean isValid() {
        return moduleCode != null && !moduleCode.trim().isEmpty() &&
               recordSn != null && recordSn > 0 &&
               businessUnit != null && !businessUnit.trim().isEmpty() &&
               loginId != null && !loginId.trim().isEmpty() &&
               timeoutMinutes != null && timeoutMinutes > 0 && timeoutMinutes <= 480; // Max 8 hours
    }
    
    @Override
    public String toString() {
        return String.format("LockRequestDTO[key=%s, user=%s, timeout=%dmin, force=%s]", 
            getLockKey(), loginId, timeoutMinutes, forceAcquire);
    }
    
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        LockRequestDTO that = (LockRequestDTO) obj;
        
        return moduleCode != null ? moduleCode.equals(that.moduleCode) : that.moduleCode == null &&
               recordSn != null ? recordSn.equals(that.recordSn) : that.recordSn == null &&
               businessUnit != null ? businessUnit.equals(that.businessUnit) : that.businessUnit == null;
    }
    
    @Override
    public int hashCode() {
        int result = moduleCode != null ? moduleCode.hashCode() : 0;
        result = 31 * result + (recordSn != null ? recordSn.hashCode() : 0);
        result = 31 * result + (businessUnit != null ? businessUnit.hashCode() : 0);
        return result;
    }
}