// LINT_TAG GENERATED_BY_AGENT_7_LOCK_CLEANUP_SERVICE
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 * DTO for lock cleanup operation reports
 */
public class LockCleanupReportDTO extends BaseResponseDTO {
    
    private String cleanupType;
    private int locksFound;
    private int locksRemoved;
    private int failedCleanups;
    private int redisKeysProcessed;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date startTime;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date endTime;
    
    private String errorMessage;
    private boolean success;

    public LockCleanupReportDTO() {
        this.success = true;
        this.locksFound = 0;
        this.locksRemoved = 0;
        this.failedCleanups = 0;
        this.redisKeysProcessed = 0;
    }

    public String getCleanupType() {
        return cleanupType;
    }

    public void setCleanupType(String cleanupType) {
        this.cleanupType = cleanupType;
    }

    public int getLocksFound() {
        return locksFound;
    }

    public void setLocksFound(int locksFound) {
        this.locksFound = locksFound;
    }

    public int getLocksRemoved() {
        return locksRemoved;
    }

    public void setLocksRemoved(int locksRemoved) {
        this.locksRemoved = locksRemoved;
    }

    public int getFailedCleanups() {
        return failedCleanups;
    }

    public void setFailedCleanups(int failedCleanups) {
        this.failedCleanups = failedCleanups;
    }

    public int getRedisKeysProcessed() {
        return redisKeysProcessed;
    }

    public void setRedisKeysProcessed(int redisKeysProcessed) {
        this.redisKeysProcessed = redisKeysProcessed;
    }

    public Date getStartTime() {
        return startTime;
    }

    public void setStartTime(Date startTime) {
        this.startTime = startTime;
    }

    public Date getEndTime() {
        return endTime;
    }

    public void setEndTime(Date endTime) {
        this.endTime = endTime;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public long getDurationMillis() {
        if (startTime != null && endTime != null) {
            return endTime.getTime() - startTime.getTime();
        }
        return 0;
    }
}