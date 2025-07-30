package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.json.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.json.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

/**
 * Data Transfer Object for lock operation responses.
 * Contains the result of lock operations and current lock state.
 * 
 * @author Agent 3 - Server-Side Lock Management Implementation
 * @version 10.19
 * @issue 2224393
 */
public class LockResponseDTO implements Serializable {
    
    private static final long serialVersionUID = 1L;
    
    public static final String STATUS_SUCCESS = "SUCCESS";
    public static final String STATUS_LOCKED_BY_OTHER = "LOCKED_BY_OTHER";
    public static final String STATUS_INVALID_REQUEST = "INVALID_REQUEST";
    public static final String STATUS_ERROR = "ERROR";
    public static final String STATUS_TIMEOUT = "TIMEOUT";
    public static final String STATUS_NOT_FOUND = "NOT_FOUND";
    public static final String STATUS_ALREADY_OWNED = "ALREADY_OWNED";
    public static final String STATUS_FORCE_RELEASED = "FORCE_RELEASED";
    
    private String status;
    private String message;
    private boolean success;
    private Long lockPk;
    private String lockKey;
    private String lockStatus;
    private String lockOwner;
    private String currentUser;
    private Date lockTimestamp;
    private Date expirationTime;
    private Integer timeoutMinutes;
    private String conflictDetails;
    private boolean canForceRelease;
    private String lockType;
    private Integer lockAcquiredCount;
    
    public LockResponseDTO() {
        this.success = false;
    }
    
    public LockResponseDTO(String status, String message, boolean success) {
        this.status = status;
        this.message = message;
        this.success = success;
    }
    
    // Static factory methods for common responses
    
    public static LockResponseDTO success(Long lockPk, String lockKey, String message) {
        LockResponseDTO response = new LockResponseDTO(STATUS_SUCCESS, message, true);
        response.setLockPk(lockPk);
        response.setLockKey(lockKey);
        return response;
    }
    
    public static LockResponseDTO lockedByOther(String lockKey, String lockOwner, Date lockTimestamp, String message) {
        LockResponseDTO response = new LockResponseDTO(STATUS_LOCKED_BY_OTHER, message, false);
        response.setLockKey(lockKey);
        response.setLockOwner(lockOwner);
        response.setLockTimestamp(lockTimestamp);
        return response;
    }
    
    public static LockResponseDTO invalidRequest(String message) {
        return new LockResponseDTO(STATUS_INVALID_REQUEST, message, false);
    }
    
    public static LockResponseDTO error(String message) {
        return new LockResponseDTO(STATUS_ERROR, message, false);
    }
    
    public static LockResponseDTO timeout(String lockKey, String message) {
        LockResponseDTO response = new LockResponseDTO(STATUS_TIMEOUT, message, false);
        response.setLockKey(lockKey);
        return response;
    }
    
    public static LockResponseDTO notFound(String lockKey, String message) {
        LockResponseDTO response = new LockResponseDTO(STATUS_NOT_FOUND, message, false);
        response.setLockKey(lockKey);
        return response;
    }
    
    public static LockResponseDTO alreadyOwned(Long lockPk, String lockKey, String message) {
        LockResponseDTO response = new LockResponseDTO(STATUS_ALREADY_OWNED, message, true);
        response.setLockPk(lockPk);
        response.setLockKey(lockKey);
        return response;
    }
    
    // Getters and Setters
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public Long getLockPk() {
        return lockPk;
    }
    
    public void setLockPk(Long lockPk) {
        this.lockPk = lockPk;
    }
    
    public String getLockKey() {
        return lockKey;
    }
    
    public void setLockKey(String lockKey) {
        this.lockKey = lockKey;
    }
    
    public String getLockStatus() {
        return lockStatus;
    }
    
    public void setLockStatus(String lockStatus) {
        this.lockStatus = lockStatus;
    }
    
    public String getLockOwner() {
        return lockOwner;
    }
    
    public void setLockOwner(String lockOwner) {
        this.lockOwner = lockOwner;
    }
    
    public String getCurrentUser() {
        return currentUser;
    }
    
    public void setCurrentUser(String currentUser) {
        this.currentUser = currentUser;
    }
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getLockTimestamp() {
        return lockTimestamp;
    }
    
    public void setLockTimestamp(Date lockTimestamp) {
        this.lockTimestamp = lockTimestamp;
    }
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    public Date getExpirationTime() {
        return expirationTime;
    }
    
    public void setExpirationTime(Date expirationTime) {
        this.expirationTime = expirationTime;
    }
    
    public Integer getTimeoutMinutes() {
        return timeoutMinutes;
    }
    
    public void setTimeoutMinutes(Integer timeoutMinutes) {
        this.timeoutMinutes = timeoutMinutes;
    }
    
    public String getConflictDetails() {
        return conflictDetails;
    }
    
    public void setConflictDetails(String conflictDetails) {
        this.conflictDetails = conflictDetails;
    }
    
    public boolean isCanForceRelease() {
        return canForceRelease;
    }
    
    public void setCanForceRelease(boolean canForceRelease) {
        this.canForceRelease = canForceRelease;
    }
    
    public String getLockType() {
        return lockType;
    }
    
    public void setLockType(String lockType) {
        this.lockType = lockType;
    }
    
    public Integer getLockAcquiredCount() {
        return lockAcquiredCount;
    }
    
    public void setLockAcquiredCount(Integer lockAcquiredCount) {
        this.lockAcquiredCount = lockAcquiredCount;
    }
    
    /**
     * Calculate remaining time until lock expires
     */
    public long getRemainingTimeMinutes() {
        if (lockTimestamp == null || timeoutMinutes == null) {
            return 0;
        }
        
        long lockTime = lockTimestamp.getTime();
        long timeoutMillis = timeoutMinutes * 60 * 1000L;
        long expirationTime = lockTime + timeoutMillis;
        long currentTime = System.currentTimeMillis();
        long remainingMillis = expirationTime - currentTime;
        
        return Math.max(0, remainingMillis / (60 * 1000));
    }
    
    /**
     * Check if the lock is expired
     */
    public boolean isExpired() {
        return getRemainingTimeMinutes() <= 0;
    }
    
    @Override
    public String toString() {
        return String.format("LockResponseDTO[status=%s, success=%s, key=%s, owner=%s, message=%s]", 
            status, success, lockKey, lockOwner, message);
    }
}