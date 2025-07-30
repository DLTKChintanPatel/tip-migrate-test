// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * DTO for lock health monitoring metrics
 */
public class LockHealthMetricsDTO extends BaseResponseDTO {
    
    private int totalActiveLocks;
    private int orphanedLocks;
    private int staleLocks;
    private int redisLockKeys;
    private double healthScore;
    private String error;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date generatedAt;
    
    private Map<String, Integer> locksByModule;
    private Map<String, Integer> locksByUser;

    public LockHealthMetricsDTO() {
        this.locksByModule = new HashMap<>();
        this.locksByUser = new HashMap<>();
        this.healthScore = 0.0;
    }

    public int getTotalActiveLocks() {
        return totalActiveLocks;
    }

    public void setTotalActiveLocks(int totalActiveLocks) {
        this.totalActiveLocks = totalActiveLocks;
    }

    public int getOrphanedLocks() {
        return orphanedLocks;
    }

    public void setOrphanedLocks(int orphanedLocks) {
        this.orphanedLocks = orphanedLocks;
    }

    public int getStaleLocks() {
        return staleLocks;
    }

    public void setStaleLocks(int staleLocks) {
        this.staleLocks = staleLocks;
    }

    public int getRedisLockKeys() {
        return redisLockKeys;
    }

    public void setRedisLockKeys(int redisLockKeys) {
        this.redisLockKeys = redisLockKeys;
    }

    public double getHealthScore() {
        return healthScore;
    }

    public void setHealthScore(double healthScore) {
        this.healthScore = healthScore;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public Date getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(Date generatedAt) {
        this.generatedAt = generatedAt;
    }

    public Map<String, Integer> getLocksByModule() {
        return locksByModule;
    }

    public void setLocksByModule(Map<String, Integer> locksByModule) {
        this.locksByModule = locksByModule;
    }

    public Map<String, Integer> getLocksByUser() {
        return locksByUser;
    }

    public void setLocksByUser(Map<String, Integer> locksByUser) {
        this.locksByUser = locksByUser;
    }

    public String getHealthStatus() {
        if (error != null) {
            return "ERROR";
        }
        
        if (healthScore >= 90) {
            return "EXCELLENT";
        } else if (healthScore >= 70) {
            return "GOOD";
        } else if (healthScore >= 50) {
            return "FAIR";
        } else {
            return "POOR";
        }
    }
}