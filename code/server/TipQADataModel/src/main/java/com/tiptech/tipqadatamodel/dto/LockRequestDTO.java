package com.tiptech.tipqadatamodel.dto;

public class LockRequestDTO extends BaseDTO {
    
    private String recordType;
    private String recordId;
    private String lockType; // READ, WRITE, EXCLUSIVE
    private String sessionId;
    private String clientIp;
    private String userAgent;
    private Long recordVersion;
    private String businessUnit;
    private Integer lockTimeoutMinutes; // Optional, defaults to system setting
    private Boolean forceAcquire; // For admin users to force unlock
    
    // Constructor
    public LockRequestDTO() {
        super();
    }
    
    public LockRequestDTO(String recordType, String recordId, String lockType, String sessionId) {
        super();
        this.recordType = recordType;
        this.recordId = recordId;
        this.lockType = lockType;
        this.sessionId = sessionId;
    }
    
    // Getters and Setters
    public String getRecordType() {
        return recordType;
    }
    
    public void setRecordType(String recordType) {
        this.recordType = recordType;
    }
    
    public String getRecordId() {
        return recordId;
    }
    
    public void setRecordId(String recordId) {
        this.recordId = recordId;
    }
    
    public String getLockType() {
        return lockType;
    }
    
    public void setLockType(String lockType) {
        this.lockType = lockType;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getClientIp() {
        return clientIp;
    }
    
    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }
    
    public String getUserAgent() {
        return userAgent;
    }
    
    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }
    
    public Long getRecordVersion() {
        return recordVersion;
    }
    
    public void setRecordVersion(Long recordVersion) {
        this.recordVersion = recordVersion;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public Integer getLockTimeoutMinutes() {
        return lockTimeoutMinutes;
    }
    
    public void setLockTimeoutMinutes(Integer lockTimeoutMinutes) {
        this.lockTimeoutMinutes = lockTimeoutMinutes;
    }
    
    public Boolean getForceAcquire() {
        return forceAcquire;
    }
    
    public void setForceAcquire(Boolean forceAcquire) {
        this.forceAcquire = forceAcquire;
    }
    
    @Override
    public String toString() {
        return "LockRequestDTO{" +
                "recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", lockType='" + lockType + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", recordVersion=" + recordVersion +
                ", businessUnit='" + businessUnit + '\'' +
                '}';
    }
}