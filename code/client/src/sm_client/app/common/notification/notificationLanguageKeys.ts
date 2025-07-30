// Language keys for notification system
export const NOTIFICATION_LANGUAGE_KEYS = {
    // Toast notifications
    RECORD_LOCKED: 'Record Locked',
    RECORD_UNLOCKED: 'Record Unlocked',
    RECORD_LOCKED_BY_USER: 'Record is locked by %1% (%2%)',
    RECORD_UNLOCKED_BY_USER: 'Record was unlocked by %1% (%2%)',
    RECORD_AVAILABLE: 'Record is available for editing',
    
    // Lock conflicts
    LOCK_CONFLICT: 'Lock Conflict',
    LOCK_TIMEOUT: 'Lock Timeout',
    RECORD_LOCK_CONFLICT: 'Another user (%1% - %2%) is currently editing this record',
    RECORD_LOCK_TIMEOUT: 'The lock held by %1% (%2%) has timed out',
    RECORD_LOCK_REFRESH_PROMPT: 'Would you like to refresh the page to get the latest data?',
    
    // Lock conflict resolution
    LOCK_CONFLICT_RESOLUTION: 'Lock Conflict Resolution',
    LOCK_CONFLICT_ESCALATION: 'Lock Conflict Escalation',
    RECORD_LOCK_DETAILS: 'Record Lock Details',
    LOCK_CONFLICT_DESCRIPTION: 'This record is currently being edited by another user. Please choose how you would like to proceed.',
    LOCK_CONFLICT_ESCALATION_DESCRIPTION: 'The lock conflict with %1% has persisted for more than %2%. You may now force override the lock if necessary.',
    
    // Actions
    AVAILABLE_ACTIONS: 'Available Actions',
    REFRESH_AND_RETRY: 'Refresh and Retry',
    REFRESH_DESCRIPTION: 'Refresh the page to get the latest data and try again',
    WAIT_FOR_RELEASE: 'Wait for Release',
    WAIT_DESCRIPTION: 'Continue monitoring until the other user releases the lock',
    FORCE_OVERRIDE: 'Force Override',
    FORCE_OVERRIDE_DESCRIPTION: 'Override the lock and continue editing (use with caution)',
    FORCE_OVERRIDE_WARNING: 'Warning: This will override the lock held by another user and may result in data conflicts. Are you sure?',
    FORCE_OVERRIDE_CONFIRMATION: 'Are you sure you want to force override this lock? This action cannot be undone.',
    ESCALATE: 'Escalate',
    
    // Button labels
    REFRESH: 'Refresh',
    WAIT: 'Wait',
    CANCEL: 'Cancel',
    CLOSE_DIALOG: 'Close dialog',
    
    // Status badges
    RECOMMENDED: 'Recommended',
    USE_WITH_CAUTION: 'Use with Caution',
    
    // Escalation
    ESCALATION_NOTICE: 'Escalation Notice',
    ESCALATION_NOTICE_DESCRIPTION: 'This lock conflict has exceeded the normal timeout period. Additional options are now available.',
    RECORD_LOCK_ESCALATION_MESSAGE: 'The lock held by %1% has persisted for %2% minutes. You may now force override if necessary.',
    
    // Countdown timer
    AUTO_ACTION_IN: 'Auto action in',
    
    // Notification preferences
    NOTIFICATION_PREFERENCES: 'Notification Preferences',
    TOAST_NOTIFICATIONS: 'Toast Notifications',
    BROWSER_NOTIFICATIONS: 'Browser Notifications',
    SOUND_NOTIFICATIONS: 'Sound Notifications',
    LOCK_CONFLICT_ESCALATION: 'Lock Conflict Escalation',
    
    // Preference options
    ENABLE_TOAST_NOTIFICATIONS: 'Enable toast notifications',
    ENABLE_BROWSER_NOTIFICATIONS: 'Enable browser notifications',
    ENABLE_SOUND_NOTIFICATIONS: 'Enable sound notifications',
    
    // Toast settings
    TOAST_POSITION: 'Toast Position',
    TOAST_TIMEOUT: 'Display Duration',
    TOP_RIGHT: 'Top Right',
    TOP_LEFT: 'Top Left',
    BOTTOM_RIGHT: 'Bottom Right',
    BOTTOM_LEFT: 'Bottom Left',
    TOP_CENTER: 'Top Center',
    BOTTOM_CENTER: 'Bottom Center',
    
    // Timeout options
    '2_SECONDS': '2 seconds',
    '3_SECONDS': '3 seconds',
    '5_SECONDS': '5 seconds',
    '10_SECONDS': '10 seconds',
    'NO_TIMEOUT': 'No timeout',
    
    // Escalation timeout
    ESCALATION_TIMEOUT: 'Escalation Timeout',
    ESCALATION_TIMEOUT_HELP: 'Time to wait before showing escalation options for lock conflicts',
    '1_MINUTE': '1 minute',
    '2_MINUTES': '2 minutes',
    '5_MINUTES': '5 minutes',
    '10_MINUTES': '10 minutes',
    '15_MINUTES': '15 minutes',
    '30_MINUTES': '30 minutes',
    
    // Browser notification status
    STATUS: 'Status',
    ENABLED: 'Enabled',
    DENIED: 'Denied',
    NOT_REQUESTED: 'Not Requested',
    NOT_SUPPORTED: 'Not Supported',
    UNKNOWN: 'Unknown',
    REQUEST_PERMISSION: 'Request Permission',
    
    // Test buttons
    TEST_TOAST_NOTIFICATION: 'Test Toast',
    TEST_BROWSER_NOTIFICATION: 'Test Browser',
    TEST_SOUND: 'Test Sound',
    
    // Test messages
    TEST_NOTIFICATION_TITLE: 'Test Notification',
    TEST_NOTIFICATION_MESSAGE: 'This is a test toast notification',
    TEST_BROWSER_NOTIFICATION_MESSAGE: 'This is a test browser notification',
    
    // Action buttons
    SAVE: 'Save',
    RESET_TO_DEFAULT: 'Reset to Default',
    
    // Confirmation messages
    PREFERENCES_SAVED_SUCCESSFULLY: 'Notification preferences saved successfully',
    DISCARD_CHANGES_CONFIRMATION: 'Do you want to discard your changes?',
    RESET_TO_DEFAULT_CONFIRMATION: 'Reset all preferences to default values?',
    
    // Error messages
    BROWSER_NOTIFICATIONS_NOT_SUPPORTED: 'Browser notifications are not supported in this browser',
    BROWSER_NOTIFICATIONS_DENIED: 'Browser notifications have been denied. Please enable them in your browser settings.',
    SOUND_PLAYBACK_ERROR: 'Unable to play notification sound. Please check your audio settings.',
    
    // Accessibility
    REFRESH_BUTTON_HELP: 'Refresh the page to get latest data',
    WAIT_BUTTON_HELP: 'Wait for the other user to release the lock',
    FORCE_OVERRIDE_BUTTON_HELP: 'Force override the lock (use with caution)',
    ESCALATE_BUTTON_HELP: 'Escalate this lock conflict',
    CANCEL_BUTTON_HELP: 'Cancel and return to previous state',
    
    // General
    CONFIRM_FORCE_OVERRIDE: 'Confirm Force Override',
    UNABLE_TO_GET_LOCK: 'Unable to acquire lock for this record',
    RECORD_LOCK_INFO_MESSAGE: 'This record is currently locked by %1% (%2%) since %3%'
};