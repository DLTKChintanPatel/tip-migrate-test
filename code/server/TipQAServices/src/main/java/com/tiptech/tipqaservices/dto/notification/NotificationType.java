package com.tiptech.tipqaservices.dto.notification;

public enum NotificationType {
    LOCK_CONFLICT("Lock Conflict"),
    REFRESH_REQUIRED("Refresh Required"),
    CONCURRENT_EDITING("Concurrent Editing"),
    RECORD_UPDATED("Record Updated"),
    SAVE_CONFLICT("Save Conflict"),
    DATA_OVERWRITE_WARNING("Data Overwrite Warning");
    
    private final String displayName;
    
    NotificationType(String displayName) {
        this.displayName = displayName;
    }
    
    public String getDisplayName() {
        return displayName;
    }
}