package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class LockStatusDTO extends BaseDTO {
    
    private String recordType;
    private String recordId;
    private Boolean hasActiveLock;
    private Long currentRecordVersion;
    private List<LockHolderInfoDTO> activeLocks;
    private Integer totalActiveLocks;
    private Boolean canAcquireLock;
    private String lockConflictReason;
    private Date lastModifiedTime;
    private String lastModifiedBy;
    private Boolean requiresRefresh;
    private String refreshMessage;
    
    // Constructor
    public LockStatusDTO() {
        super();
    }
    
    public LockStatusDTO(String recordType, String recordId) {
        super();
        this.recordType = recordType;
        this.recordId = recordId;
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
    
    public Boolean getHasActiveLock() {
        return hasActiveLock;
    }
    
    public void setHasActiveLock(Boolean hasActiveLock) {
        this.hasActiveLock = hasActiveLock;
    }
    
    public Long getCurrentRecordVersion() {
        return currentRecordVersion;
    }
    
    public void setCurrentRecordVersion(Long currentRecordVersion) {
        this.currentRecordVersion = currentRecordVersion;
    }
    
    public List<LockHolderInfoDTO> getActiveLocks() {
        return activeLocks;
    }
    
    public void setActiveLocks(List<LockHolderInfoDTO> activeLocks) {
        this.activeLocks = activeLocks;
    }
    
    public Integer getTotalActiveLocks() {
        return totalActiveLocks;
    }
    
    public void setTotalActiveLocks(Integer totalActiveLocks) {
        this.totalActiveLocks = totalActiveLocks;
    }
    
    public Boolean getCanAcquireLock() {
        return canAcquireLock;
    }
    
    public void setCanAcquireLock(Boolean canAcquireLock) {
        this.canAcquireLock = canAcquireLock;
    }
    
    public String getLockConflictReason() {
        return lockConflictReason;
    }
    
    public void setLockConflictReason(String lockConflictReason) {
        this.lockConflictReason = lockConflictReason;
    }
    
    public Date getLastModifiedTime() {
        return lastModifiedTime;
    }
    
    public void setLastModifiedTime(Date lastModifiedTime) {
        this.lastModifiedTime = lastModifiedTime;
    }
    
    public String getLastModifiedBy() {
        return lastModifiedBy;
    }
    
    public void setLastModifiedBy(String lastModifiedBy) {
        this.lastModifiedBy = lastModifiedBy;
    }
    
    public Boolean getRequiresRefresh() {
        return requiresRefresh;
    }
    
    public void setRequiresRefresh(Boolean requiresRefresh) {
        this.requiresRefresh = requiresRefresh;
    }
    
    public String getRefreshMessage() {
        return refreshMessage;
    }
    
    public void setRefreshMessage(String refreshMessage) {
        this.refreshMessage = refreshMessage;
    }
    
    @Override
    public String toString() {
        return "LockStatusDTO{" +
                "recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", hasActiveLock=" + hasActiveLock +
                ", totalActiveLocks=" + totalActiveLocks +
                ", canAcquireLock=" + canAcquireLock +
                ", requiresRefresh=" + requiresRefresh +
                '}';
    }
}