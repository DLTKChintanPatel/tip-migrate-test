package com.tiptech.tipqadatamodel.dto;

public class LockUpgradeRequestDTO extends BaseDTO {
    
    private String recordType;
    private String recordId;
    private String sessionId;
    private String currentLockType;
    private String newLockType;
    private String upgradeReason;
    
    // Constructor
    public LockUpgradeRequestDTO() {
        super();
    }
    
    public LockUpgradeRequestDTO(String recordType, String recordId, String sessionId, String newLockType) {
        super();
        this.recordType = recordType;
        this.recordId = recordId;
        this.sessionId = sessionId;
        this.newLockType = newLockType;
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
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getCurrentLockType() {
        return currentLockType;
    }
    
    public void setCurrentLockType(String currentLockType) {
        this.currentLockType = currentLockType;
    }
    
    public String getNewLockType() {
        return newLockType;
    }
    
    public void setNewLockType(String newLockType) {
        this.newLockType = newLockType;
    }
    
    public String getUpgradeReason() {
        return upgradeReason;
    }
    
    public void setUpgradeReason(String upgradeReason) {
        this.upgradeReason = upgradeReason;
    }
    
    @Override
    public String toString() {
        return "LockUpgradeRequestDTO{" +
                "recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", sessionId='" + sessionId + '\'' +
                ", currentLockType='" + currentLockType + '\'' +
                ", newLockType='" + newLockType + '\'' +
                ", upgradeReason='" + upgradeReason + '\'' +
                '}';
    }
}