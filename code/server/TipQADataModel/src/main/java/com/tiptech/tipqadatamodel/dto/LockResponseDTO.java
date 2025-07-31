package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LockResponseDTO extends BaseDTO {
    
    private Long lockId;
    private String recordType;
    private String recordId;
    private String lockType;
    private String lockStatus;
    private String userId;
    private String sessionId;
    private Date acquiredTime;
    private Date expiryTime;
    private Date lastActivityTime;
    private Long recordVersion;
    private String businessUnit;
    private Boolean lockAcquired;
    private String conflictReason;
    private LockHolderInfoDTO currentLockHolder;
    private Integer remainingTimeMinutes;
    
    // Constructor
    public LockResponseDTO() {
        super();
    }
    
    public LockResponseDTO(boolean lockAcquired) {
        super();
        this.lockAcquired = lockAcquired;
    }
    
    // Getters and Setters
    public Long getLockId() {
        return lockId;
    }
    
    public void setLockId(Long lockId) {
        this.lockId = lockId;
    }
    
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
    
    public String getLockStatus() {
        return lockStatus;
    }
    
    public void setLockStatus(String lockStatus) {
        this.lockStatus = lockStatus;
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
    
    public Date getAcquiredTime() {
        return acquiredTime;
    }
    
    public void setAcquiredTime(Date acquiredTime) {
        this.acquiredTime = acquiredTime;
    }
    
    public Date getExpiryTime() {
        return expiryTime;
    }
    
    public void setExpiryTime(Date expiryTime) {
        this.expiryTime = expiryTime;
    }
    
    public Date getLastActivityTime() {
        return lastActivityTime;
    }
    
    public void setLastActivityTime(Date lastActivityTime) {
        this.lastActivityTime = lastActivityTime;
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
    
    public Boolean getLockAcquired() {
        return lockAcquired;
    }
    
    public void setLockAcquired(Boolean lockAcquired) {
        this.lockAcquired = lockAcquired;
    }
    
    public String getConflictReason() {
        return conflictReason;
    }
    
    public void setConflictReason(String conflictReason) {
        this.conflictReason = conflictReason;
    }
    
    public LockHolderInfoDTO getCurrentLockHolder() {
        return currentLockHolder;
    }
    
    public void setCurrentLockHolder(LockHolderInfoDTO currentLockHolder) {
        this.currentLockHolder = currentLockHolder;
    }
    
    public Integer getRemainingTimeMinutes() {
        return remainingTimeMinutes;
    }
    
    public void setRemainingTimeMinutes(Integer remainingTimeMinutes) {
        this.remainingTimeMinutes = remainingTimeMinutes;
    }
    
    @Override
    public String toString() {
        return "LockResponseDTO{" +
                "lockId=" + lockId +
                ", recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", lockAcquired=" + lockAcquired +
                ", lockStatus='" + lockStatus + '\'' +
                ", userId='" + userId + '\'' +
                ", conflictReason='" + conflictReason + '\'' +
                '}';
    }
}