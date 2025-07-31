package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class UserLocksResponseDTO extends BaseDTO {
    
    private List<LockHolderInfoDTO> userLocks;
    private Integer totalLocks;
    private String sessionId;
    
    // Constructor
    public UserLocksResponseDTO() {
        super();
        this.totalLocks = 0;
    }
    
    // Getters and Setters
    public List<LockHolderInfoDTO> getUserLocks() {
        return userLocks;
    }
    
    public void setUserLocks(List<LockHolderInfoDTO> userLocks) {
        this.userLocks = userLocks;
    }
    
    public Integer getTotalLocks() {
        return totalLocks;
    }
    
    public void setTotalLocks(Integer totalLocks) {
        this.totalLocks = totalLocks;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
    
    @Override
    public String toString() {
        return "UserLocksResponseDTO{" +
                "totalLocks=" + totalLocks +
                ", sessionId='" + sessionId + '\'' +
                '}';
    }
}