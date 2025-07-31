package com.tiptech.tipqadatamodel.dto;

public class ForceReleaseLockRequestDTO extends BaseDTO {
    
    private String reason;
    private String adminComment;
    private Boolean notifyUser;
    
    // Constructor
    public ForceReleaseLockRequestDTO() {
        super();
        this.notifyUser = true; // Default to notifying the user
    }
    
    public ForceReleaseLockRequestDTO(String reason) {
        this();
        this.reason = reason;
    }
    
    // Getters and Setters
    public String getReason() {
        return reason;
    }
    
    public void setReason(String reason) {
        this.reason = reason;
    }
    
    public String getAdminComment() {
        return adminComment;
    }
    
    public void setAdminComment(String adminComment) {
        this.adminComment = adminComment;
    }
    
    public Boolean getNotifyUser() {
        return notifyUser;
    }
    
    public void setNotifyUser(Boolean notifyUser) {
        this.notifyUser = notifyUser;
    }
    
    @Override
    public String toString() {
        return "ForceReleaseLockRequestDTO{" +
                "reason='" + reason + '\'' +
                ", adminComment='" + adminComment + '\'' +
                ", notifyUser=" + notifyUser +
                '}';
    }
}