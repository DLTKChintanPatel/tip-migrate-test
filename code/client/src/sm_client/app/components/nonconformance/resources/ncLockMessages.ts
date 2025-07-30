/**
 * Enhanced lock-related messages for NC forms
 * These messages support the enhanced lock conflict resolution functionality
 */

export const NcLockMessages = {
    // Enhanced lock conflict messages
    RECORD_LOCK_CONFLICT: "Record Lock Conflict",
    LOCKED_BY_SAME_USER_IN_OTHER_SESSION_ENHANCED: "This record is currently locked by you in another browser tab or session. You can continue working here, but changes in other sessions may be lost.",
    NC_DATA_CHANGED_BY_ANOTHER_USER: "This NC has been modified by another user since you last loaded it. Your changes may overwrite their work.",
    
    // Resolution options
    RESOLUTION_OPTIONS: "Resolution Options",
    REFRESH_DATA: "Refresh Data",
    OVERRIDE_LOCK: "Continue Anyway",
    
    // Help text
    REFRESH_DATA_HELP_TEXT: "Load the latest data from the server, discarding your unsaved changes.",
    OVERRIDE_LOCK_HELP_TEXT: "Continue with your changes, potentially overwriting other users' work.",
    CANCEL_HELP_TEXT: "Return to the form without making changes.",
    
    // Confirmation messages
    CONFIRM_OVERRIDE_CHANGED_DATA: "Are you sure you want to continue? This will overwrite changes made by other users.",
    CONFIRM_OVERRIDE_SESSION_LOCK: "Are you sure you want to take control of this record from your other session?",
    
    // Error messages
    ERROR_REFRESHING_DATA: "Failed to refresh data. Please try again.",
    ERROR_OVERRIDING_DATA: "Failed to override lock. Please try again.",
    SAVE_VALIDATION_FAILED: "Save validation failed. Please check for conflicts.",
    VALIDATION_SERVICE_ERROR: "Validation service is temporarily unavailable.",
    
    // Enhanced save blocking messages
    SAVE_IDENTIFICATION_BEFORE_PROCEEDING: "Please save the Identification information before proceeding to the next phase.",
    LOCK_SERVICE_UNAVAILABLE_READ_ONLY_MODE: "Lock service is temporarily unavailable. Operating in read-only mode to prevent conflicts.",
    OVERRIDING_WILL_LOSE_OTHER_USER_CHANGES: "Proceeding will overwrite changes made by other users.",
    
    // Multi-tab session messages
    MULTIPLE_TABS_DETECTED: "Multiple tabs with this NC are open. Changes in other tabs may conflict with your work.",
    SESSION_CONFLICT_DETECTED: "A conflict with another session has been detected.",
    TAB_SESSION_EXPIRED: "Your session in this tab has expired. Please refresh to continue working.",
    
    // Phase transition messages
    PHASE_TRANSITION_BLOCKED: "Phase transition blocked due to lock conflict.",
    UNSAVED_CHANGES_WILL_BE_LOST: "Navigating away will lose your unsaved changes.",
    CONFIRM_NAVIGATION_WITH_CHANGES: "You have unsaved changes. Are you sure you want to navigate away?",
    
    // Enhanced status messages
    RECORD_IS_NOT_LOCKED_ENHANCED: "Record is available for editing",
    RECORD_LOCKED_BY_YOU_OTHER_SESSION: "Locked by you in another session",
    RECORD_LOCKED_BY_OTHER_USER_ENHANCED: "Locked by another user - read-only mode",
    LOCK_STATUS_CHECKING: "Checking lock status...",
    LOCK_ACQUIRED_SUCCESSFULLY: "Lock acquired successfully",
    LOCK_RELEASED_SUCCESSFULLY: "Lock released successfully",
    
    // Graceful degradation messages
    OPERATING_IN_DEGRADED_MODE: "Operating in degraded mode due to service unavailability",
    LIMITED_FUNCTIONALITY_AVAILABLE: "Limited functionality available - some features may be disabled",
    SERVICE_RESTORATION_IN_PROGRESS: "Service restoration in progress. Please try again shortly.",
    
    // Button and action labels
    TAKE_CONTROL: "Take Control",
    REFRESH_AND_RELOAD: "Refresh & Reload",
    WORK_OFFLINE: "Work Offline",
    VIEW_CONFLICTS: "View Conflicts",
    RESOLVE_CONFLICTS: "Resolve Conflicts",
    
    // Detailed conflict information
    CONFLICT_DETECTED_AT: "Conflict detected at",
    LAST_MODIFIED_BY: "Last modified by",
    YOUR_LAST_SAVE: "Your last save",
    OTHER_USER_LAST_SAVE: "Other user's last save",
    DATA_COMPARISON_AVAILABLE: "Data comparison available",
    
    // Advanced lock management
    FORCE_UNLOCK_WARNING: "Force unlocking may cause data loss for other users.",
    ADMIN_OVERRIDE_REQUIRED: "Administrator override required for this operation.",
    LOCK_TIMEOUT_WARNING: "Lock will expire automatically in {0} minutes.",
    AUTO_SAVE_CONFLICT: "Auto-save conflict detected with manual changes.",
    
    // Workflow specific messages
    WORKFLOW_STATE_CONFLICT: "Workflow state has changed since you last loaded this record.",
    APPROVAL_STATUS_CHANGED: "Approval status has been modified by another user.",
    DISPOSITION_UPDATED_BY_OTHER: "Disposition has been updated by another user.",
    
    // Recovery and troubleshooting
    ATTEMPTING_LOCK_RECOVERY: "Attempting to recover lock state...",
    LOCK_RECOVERY_SUCCESSFUL: "Lock state recovered successfully.",
    LOCK_RECOVERY_FAILED: "Lock recovery failed. Please refresh the page.",
    CONTACT_ADMINISTRATOR: "If problems persist, please contact your system administrator.",
    
    // Success messages
    CONFLICT_RESOLVED_SUCCESSFULLY: "Conflict resolved successfully.",
    DATA_SYNCHRONIZED: "Data synchronized with server.",
    LOCK_STATUS_UPDATED: "Lock status updated successfully.",
    SESSION_SYNCHRONIZED: "Session synchronized across tabs."
};

/**
 * Helper function to get localized lock messages
 */
export function getNcLockMessage(key: keyof typeof NcLockMessages, params?: string[]): string {
    let message = NcLockMessages[key] || key;
    
    if (params) {
        params.forEach((param, index) => {
            message = message.replace(`{${index}}`, param);
        });
    }
    
    return message;
}