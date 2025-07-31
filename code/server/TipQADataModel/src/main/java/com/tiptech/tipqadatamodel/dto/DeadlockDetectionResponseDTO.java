package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DeadlockDetectionResponseDTO extends BaseDTO {
    
    private Boolean deadlocksDetected;
    private Integer deadlockCount;
    private List<DeadlockInfoDTO> deadlocks;
    private Integer resolvedCount;
    private String resolutionStrategy; // TIMEOUT_BASED, PRIORITY_BASED, MANUAL
    
    // Constructor
    public DeadlockDetectionResponseDTO() {
        super();
        this.deadlocksDetected = false;
        this.deadlockCount = 0;
        this.resolvedCount = 0;
    }
    
    // Getters and Setters
    public Boolean getDeadlocksDetected() {
        return deadlocksDetected;
    }
    
    public void setDeadlocksDetected(Boolean deadlocksDetected) {
        this.deadlocksDetected = deadlocksDetected;
    }
    
    public Integer getDeadlockCount() {
        return deadlockCount;
    }
    
    public void setDeadlockCount(Integer deadlockCount) {
        this.deadlockCount = deadlockCount;
    }
    
    public List<DeadlockInfoDTO> getDeadlocks() {
        return deadlocks;
    }
    
    public void setDeadlocks(List<DeadlockInfoDTO> deadlocks) {
        this.deadlocks = deadlocks;
    }
    
    public Integer getResolvedCount() {
        return resolvedCount;
    }
    
    public void setResolvedCount(Integer resolvedCount) {
        this.resolvedCount = resolvedCount;
    }
    
    public String getResolutionStrategy() {
        return resolutionStrategy;
    }
    
    public void setResolutionStrategy(String resolutionStrategy) {
        this.resolutionStrategy = resolutionStrategy;
    }
    
    @Override
    public String toString() {
        return "DeadlockDetectionResponseDTO{" +
                "deadlocksDetected=" + deadlocksDetected +
                ", deadlockCount=" + deadlockCount +
                ", resolvedCount=" + resolvedCount +
                ", resolutionStrategy='" + resolutionStrategy + '\'' +
                '}';
    }
}