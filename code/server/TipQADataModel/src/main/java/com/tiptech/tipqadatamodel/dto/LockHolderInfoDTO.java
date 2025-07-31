package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class LockHolderInfoDTO extends BaseDTO {
    
    private String userId;
    private String userDisplayName;
    private String sessionId;
    private String lockType;
    private Date acquiredTime;
    private Date lastActivityTime;
    private Date expiryTime;
    private String clientIp;
    private Integer remainingTimeMinutes;
    private Boolean isCurrentUser;
    private Boolean canForceUnlock;
    
    // Constructor
    public LockHolderInfoDTO() {
        super();
    }
    
    public LockHolderInfoDTO(String userId, String lockType, Date acquiredTime) {
        super();
        this.userId = userId;
        this.lockType = lockType;
        this.acquiredTime = acquiredTime;
    }
    
    // Getters and Setters
    public String getUserId() {
        return userId;
    }
    
    public void setUserId(String userId) {
        this.userId = userId;
    }
    
    public String getUserDisplayName() {
        return userDisplayName;
    }
    
    public void setUserDisplayName(String userDisplayName) {
        this.userDisplayName = userDisplayName;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    public String getLockType() {
        return lockType;
    }
    
    public void setLockType(String lockType) {
        this.lockType = lockType;
    }
    
    public Date getAcquiredTime() {
        return acquiredTime;
    }
    
    public void setAcquiredTime(Date acquiredTime) {
        this.acquiredTime = acquiredTime;
    }
    
    public Date getLastActivityTime() {
        return lastActivityTime;
    }
    
    public void setLastActivityTime(Date lastActivityTime) {
        this.lastActivityTime = lastActivityTime;
    }
    
    public Date getExpiryTime() {
        return expiryTime;
    }
    
    public void setExpiryTime(Date expiryTime) {
        this.expiryTime = expiryTime;
    }
    
    public String getClientIp() {
        return clientIp;
    }
    
    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }
    
    public Integer getRemainingTimeMinutes() {
        return remainingTimeMinutes;
    }
    
    public void setRemainingTimeMinutes(Integer remainingTimeMinutes) {
        this.remainingTimeMinutes = remainingTimeMinutes;
    }
    
    public Boolean getIsCurrentUser() {
        return isCurrentUser;
    }
    
    public void setIsCurrentUser(Boolean isCurrentUser) {
        this.isCurrentUser = isCurrentUser;
    }
    
    public Boolean getCanForceUnlock() {
        return canForceUnlock;
    }
    
    public void setCanForceUnlock(Boolean canForceUnlock) {
        this.canForceUnlock = canForceUnlock;
    }
    
    @Override
    public String toString() {
        return "LockHolderInfoDTO{" +
                "userId='" + userId + '\'' +
                ", userDisplayName='" + userDisplayName + '\'' +
                ", lockType='" + lockType + '\'' +
                ", acquiredTime=" + acquiredTime +
                ", remainingTimeMinutes=" + remainingTimeMinutes +
                '}';
    }
}