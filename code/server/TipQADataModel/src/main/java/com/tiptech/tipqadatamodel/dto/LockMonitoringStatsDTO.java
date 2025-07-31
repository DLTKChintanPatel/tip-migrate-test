package com.tiptech.tipqadatamodel.dto;

import java.util.List;
import java.util.Map;

public class LockMonitoringStatsDTO extends BaseDTO {
    
    private Integer totalActiveLocks;
    private Integer expiredLocks;
    private Integer totalConflicts;
    private Integer resolvedConflicts;
    private Map<String, Integer> locksPerUser;
    private Map<String, Integer> locksPerRecordType;
    private List<LockHolderInfoDTO> longestHeldLocks;
    private List<LockConflictSummaryDTO> recentConflicts;
    private Double averageLockDurationMinutes;
    private Integer deadlocksDetected;
    private Integer deadlocksResolved;
    
    // Constructor
    public LockMonitoringStatsDTO() {
        super();
        this.totalActiveLocks = 0;
        this.expiredLocks = 0;
        this.totalConflicts = 0;
        this.resolvedConflicts = 0;
        this.deadlocksDetected = 0;
        this.deadlocksResolved = 0;
    }
    
    // Getters and Setters
    public Integer getTotalActiveLocks() {
        return totalActiveLocks;
    }
    
    public void setTotalActiveLocks(Integer totalActiveLocks) {
        this.totalActiveLocks = totalActiveLocks;
    }
    
    public Integer getExpiredLocks() {
        return expiredLocks;
    }
    
    public void setExpiredLocks(Integer expiredLocks) {
        this.expiredLocks = expiredLocks;
    }
    
    public Integer getTotalConflicts() {
        return totalConflicts;
    }
    
    public void setTotalConflicts(Integer totalConflicts) {
        this.totalConflicts = totalConflicts;
    }
    
    public Integer getResolvedConflicts() {
        return resolvedConflicts;
    }
    
    public void setResolvedConflicts(Integer resolvedConflicts) {
        this.resolvedConflicts = resolvedConflicts;
    }
    
    public Map<String, Integer> getLocksPerUser() {
        return locksPerUser;
    }
    
    public void setLocksPerUser(Map<String, Integer> locksPerUser) {
        this.locksPerUser = locksPerUser;
    }
    
    public Map<String, Integer> getLocksPerRecordType() {
        return locksPerRecordType;
    }
    
    public void setLocksPerRecordType(Map<String, Integer> locksPerRecordType) {
        this.locksPerRecordType = locksPerRecordType;
    }
    
    public List<LockHolderInfoDTO> getLongestHeldLocks() {
        return longestHeldLocks;
    }
    
    public void setLongestHeldLocks(List<LockHolderInfoDTO> longestHeldLocks) {
        this.longestHeldLocks = longestHeldLocks;
    }
    
    public List<LockConflictSummaryDTO> getRecentConflicts() {
        return recentConflicts;
    }
    
    public void setRecentConflicts(List<LockConflictSummaryDTO> recentConflicts) {
        this.recentConflicts = recentConflicts;
    }
    
    public Double getAverageLockDurationMinutes() {
        return averageLockDurationMinutes;
    }
    
    public void setAverageLockDurationMinutes(Double averageLockDurationMinutes) {
        this.averageLockDurationMinutes = averageLockDurationMinutes;
    }
    
    public Integer getDeadlocksDetected() {
        return deadlocksDetected;
    }
    
    public void setDeadlocksDetected(Integer deadlocksDetected) {
        this.deadlocksDetected = deadlocksDetected;
    }
    
    public Integer getDeadlocksResolved() {
        return deadlocksResolved;
    }
    
    public void setDeadlocksResolved(Integer deadlocksResolved) {
        this.deadlocksResolved = deadlocksResolved;
    }
    
    @Override
    public String toString() {
        return "LockMonitoringStatsDTO{" +
                "totalActiveLocks=" + totalActiveLocks +
                ", expiredLocks=" + expiredLocks +
                ", totalConflicts=" + totalConflicts +
                ", resolvedConflicts=" + resolvedConflicts +
                ", deadlocksDetected=" + deadlocksDetected +
                ", deadlocksResolved=" + deadlocksResolved +
                '}';
    }
}