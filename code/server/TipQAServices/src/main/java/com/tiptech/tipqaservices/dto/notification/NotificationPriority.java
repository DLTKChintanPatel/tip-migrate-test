package com.tiptech.tipqaservices.dto.notification;

public enum NotificationPriority {
    LOW(1, "Low"),
    MEDIUM(2, "Medium"),
    HIGH(3, "High"),
    CRITICAL(4, "Critical");
    
    private final int value;
    private final String displayName;
    
    NotificationPriority(int value, String displayName) {
        this.value = value;
        this.displayName = displayName;
    }
    
    public int getValue() {
        return value;
    }
    
    public String getDisplayName() {
        return displayName;
    }
}