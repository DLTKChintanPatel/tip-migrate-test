package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LockConflictSummaryDTO extends BaseDTO {
    
    private Long conflictId;
    private String recordType;
    private String recordId;
    private String conflictingUserId;
    private String requestingUserId;
    private String conflictType;
    private Date conflictTime;
    private String resolutionAction;
    private Boolean resolved;
    private Date resolvedTime;
    
    // Constructor
    public LockConflictSummaryDTO() {
        super();
        this.resolved = false;
    }
    
    // Getters and Setters
    public Long getConflictId() {
        return conflictId;
    }
    
    public void setConflictId(Long conflictId) {
        this.conflictId = conflictId;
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
    
    public String getConflictingUserId() {
        return conflictingUserId;
    }
    
    public void setConflictingUserId(String conflictingUserId) {
        this.conflictingUserId = conflictingUserId;
    }
    
    public String getRequestingUserId() {
        return requestingUserId;
    }
    
    public void setRequestingUserId(String requestingUserId) {
        this.requestingUserId = requestingUserId;
    }
    
    public String getConflictType() {
        return conflictType;
    }
    
    public void setConflictType(String conflictType) {
        this.conflictType = conflictType;
    }
    
    public Date getConflictTime() {
        return conflictTime;
    }
    
    public void setConflictTime(Date conflictTime) {
        this.conflictTime = conflictTime;
    }
    
    public String getResolutionAction() {
        return resolutionAction;
    }
    
    public void setResolutionAction(String resolutionAction) {
        this.resolutionAction = resolutionAction;
    }
    
    public Boolean getResolved() {
        return resolved;
    }
    
    public void setResolved(Boolean resolved) {
        this.resolved = resolved;
    }
    
    public Date getResolvedTime() {
        return resolvedTime;
    }
    
    public void setResolvedTime(Date resolvedTime) {
        this.resolvedTime = resolvedTime;
    }
    
    @Override
    public String toString() {
        return "LockConflictSummaryDTO{" +
                "conflictId=" + conflictId +
                ", recordType='" + recordType + '\'' +
                ", recordId='" + recordId + '\'' +
                ", conflictingUserId='" + conflictingUserId + '\'' +
                ", requestingUserId='" + requestingUserId + '\'' +
                ", conflictType='" + conflictType + '\'' +
                ", resolved=" + resolved +
                '}';
    }
}