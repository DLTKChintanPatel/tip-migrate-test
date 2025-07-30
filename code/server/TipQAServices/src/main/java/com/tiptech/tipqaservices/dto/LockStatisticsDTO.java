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
 * DTO for lock usage statistics and analytics
 */
public class LockStatisticsDTO extends BaseResponseDTO {
    
    private int totalLocks;
    private int averageLockDurationMinutes;
    private String error;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date fromDate;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date toDate;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date generatedAt;
    
    private Map<String, Integer> moduleStatistics;
    private Map<String, Integer> userStatistics;
    private Map<String, Integer> businessUnitStatistics;
    private Map<String, Object> redisStatistics;

    public LockStatisticsDTO() {
        this.moduleStatistics = new HashMap<>();
        this.userStatistics = new HashMap<>();
        this.businessUnitStatistics = new HashMap<>();
        this.redisStatistics = new HashMap<>();
    }

    public int getTotalLocks() {
        return totalLocks;
    }

    public void setTotalLocks(int totalLocks) {
        this.totalLocks = totalLocks;
    }

    public int getAverageLockDurationMinutes() {
        return averageLockDurationMinutes;
    }

    public void setAverageLockDurationMinutes(int averageLockDurationMinutes) {
        this.averageLockDurationMinutes = averageLockDurationMinutes;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Date getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(Date generatedAt) {
        this.generatedAt = generatedAt;
    }

    public Map<String, Integer> getModuleStatistics() {
        return moduleStatistics;
    }

    public void setModuleStatistics(Map<String, Integer> moduleStatistics) {
        this.moduleStatistics = moduleStatistics;
    }

    public Map<String, Integer> getUserStatistics() {
        return userStatistics;
    }

    public void setUserStatistics(Map<String, Integer> userStatistics) {
        this.userStatistics = userStatistics;
    }

    public Map<String, Integer> getBusinessUnitStatistics() {
        return businessUnitStatistics;
    }

    public void setBusinessUnitStatistics(Map<String, Integer> businessUnitStatistics) {
        this.businessUnitStatistics = businessUnitStatistics;
    }

    public Map<String, Object> getRedisStatistics() {
        return redisStatistics;
    }

    public void setRedisStatistics(Map<String, Object> redisStatistics) {
        this.redisStatistics = redisStatistics;
    }

    public String getMostActiveModule() {
        return moduleStatistics.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");
    }

    public String getMostActiveUser() {
        return userStatistics.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");
    }
}