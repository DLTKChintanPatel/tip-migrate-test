package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class DeadlockInfoDTO extends BaseDTO {
    
    private String deadlockId;
    private List<Long> involvedLockIds;
    private List<String> involvedUsers;
    private List<String> involvedRecords;
    private Date detectedTime;
    private String detectionMethod; // CYCLE_DETECTION, TIMEOUT_ANALYSIS
    private Boolean resolved;
    private Date resolvedTime;
    private String resolutionAction;
    private String victimLockId; // Lock that was forcibly released to break deadlock
    
    // Constructor
    public DeadlockInfoDTO() {
        super();
        this.resolved = false;
    }
    
    // Getters and Setters
    public String getDeadlockId() {
        return deadlockId;
    }
    
    public void setDeadlockId(String deadlockId) {
        this.deadlockId = deadlockId;
    }
    
    public List<Long> getInvolvedLockIds() {
        return involvedLockIds;
    }
    
    public void setInvolvedLockIds(List<Long> involvedLockIds) {
        this.involvedLockIds = involvedLockIds;
    }
    
    public List<String> getInvolvedUsers() {
        return involvedUsers;
    }
    
    public void setInvolvedUsers(List<String> involvedUsers) {
        this.involvedUsers = involvedUsers;
    }
    
    public List<String> getInvolvedRecords() {
        return involvedRecords;
    }
    
    public void setInvolvedRecords(List<String> involvedRecords) {
        this.involvedRecords = involvedRecords;
    }
    
    public Date getDetectedTime() {
        return detectedTime;
    }
    
    public void setDetectedTime(Date detectedTime) {
        this.detectedTime = detectedTime;
    }
    
    public String getDetectionMethod() {
        return detectionMethod;
    }
    
    public void setDetectionMethod(String detectionMethod) {
        this.detectionMethod = detectionMethod;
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
    
    public String getResolutionAction() {
        return resolutionAction;
    }
    
    public void setResolutionAction(String resolutionAction) {
        this.resolutionAction = resolutionAction;
    }
    
    public String getVictimLockId() {
        return victimLockId;
    }
    
    public void setVictimLockId(String victimLockId) {
        this.victimLockId = victimLockId;
    }
    
    @Override
    public String toString() {
        return "DeadlockInfoDTO{" +
                "deadlockId='" + deadlockId + '\'' +
                ", involvedUsers=" + involvedUsers +
                ", involvedRecords=" + involvedRecords +
                ", detectedTime=" + detectedTime +
                ", resolved=" + resolved +
                '}';
    }
}