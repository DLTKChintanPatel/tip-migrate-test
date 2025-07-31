package com.tiptech.tipqaservices.dto.notification;

public enum NotificationStatus {
    PENDING("Pending"),
    DELIVERED("Delivered"),
    ACKNOWLEDGED("Acknowledged"),
    EXPIRED("Expired");
    
    private final String displayName;
    
    NotificationStatus(String displayName) {
        this.displayName = displayName;
    }
    
    public String getDisplayName() {
        return displayName;
    }
}