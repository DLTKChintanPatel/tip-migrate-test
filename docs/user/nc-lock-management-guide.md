# NC Lock Management User Guide

## Introduction

The Non-Conformance (NC) Lock Management system prevents data loss when multiple users work on the same NC record simultaneously. This guide explains how the system works and how to use it effectively.

## What is Record Locking?

Record locking is a safety feature that prevents multiple users from editing the same NC record at the same time. When you open an NC record for editing, the system automatically locks it to protect your work from being overwritten by other users.

## How Record Locking Works

### Automatic Locking
- When you open an NC record, it's automatically locked for your session
- Other users will see that the record is locked and who is currently editing it
- The lock is released when you close the record or your session ends

### Visual Indicators
- **Green Lock Icon**: Record is locked by you - safe to edit
- **Red Lock Icon**: Record is locked by another user - read-only mode
- **Yellow Warning**: Lock conflict detected - action required

## Common Scenarios

### Scenario 1: Normal Usage
1. You open NC-12345 for editing
2. System automatically locks the record for you
3. Lock indicator shows green - you can safely make changes
4. Other users see the record is locked by you
5. When you finish and close the record, the lock is automatically released

### Scenario 2: Someone Else is Editing
1. You try to open NC-12345
2. System shows: "Record is currently locked by John Smith (opened 10:30 AM)"
3. You can view the record in read-only mode
4. System will notify you when the record becomes available

### Scenario 3: Lock Conflict Warning
This happens when you have a record open while someone else makes changes:

1. You have NC-12345 open in Identification phase
2. Another user opens the same record, moves it to Discrepancy phase, and adds information
3. When you try to save or navigate, you'll see a warning:
   
   **⚠️ WARNING: This record has been updated by another user**
   
   **Sarah Johnson made changes on 07/31/2025 at 2:15 PM**
   
   **Your current view may be outdated. What would you like to do?**
   
   - **Refresh**: Load the latest version (you'll lose unsaved changes)
   - **Continue**: Keep your current view (may overwrite other user's changes)
   - **Save & Refresh**: Save your changes then load latest version

## User Interface Elements

### Lock Status Bar
Located at the top of each NC record:
```
🔒 Record Status: Locked by you | Last updated: 07/31/2025 2:30 PM | Auto-refresh: ON
```

### Lock Information Tooltip
Hover over the lock icon to see:
- Who has the record locked
- When it was locked
- Estimated time until auto-release

### Warning Messages
The system displays different warnings based on the situation:

**Record Locked by Another User:**
```
⚠️ This record is currently being edited by John Smith
   Locked since: 07/31/2025 2:15 PM
   [View Read-Only] [Request Notification When Available]
```

**Outdated Information Warning:**
```
⚠️ This record has been updated while you were viewing it
   Last updated by: Sarah Johnson at 07/31/2025 2:20 PM
   [Refresh Now] [Continue with Current View] [Compare Changes]
```

## Best Practices

### 1. Work Efficiently
- Don't keep records open longer than necessary
- Close records when taking breaks or switching tasks
- Save your work frequently

### 2. Handle Conflicts Properly
- Always read warning messages carefully
- When in doubt, refresh to get the latest information
- Communicate with team members about concurrent work

### 3. Use the Notification System
- Enable notifications for when locked records become available
- Check your notification preferences in Settings

### 4. Plan Collaborative Work
- Coordinate with team members when multiple people need to work on the same NC
- Use the comment system to communicate about changes
- Consider working on different phases/sections simultaneously

## Troubleshooting Common Issues

### "I can't edit this record"
**Possible causes:**
- Record is locked by another user
- Your session has expired
- You don't have edit permissions for current phase

**Solutions:**
1. Check the lock status indicator
2. Wait for the lock to be released
3. Contact the user who has it locked
4. Verify your permissions with your administrator

### "My changes disappeared"
**Possible causes:**
- Another user saved changes after you started editing
- You didn't have a proper lock on the record
- Network connection was lost during save

**Prevention:**
- Always verify you have the lock (green indicator) before editing
- Save frequently while working
- Pay attention to warning messages

### "I'm seeing old information"
**Possible causes:**
- Another user updated the record while you had it open
- Browser cache is showing outdated data
- You dismissed an update warning

**Solutions:**
1. Click the refresh button in the lock status bar
2. Close and reopen the record
3. Clear your browser cache if problems persist

### "The record won't unlock"
**Possible causes:**
- Browser tab was closed improperly
- Network connection was lost
- System error occurred

**Solutions:**
1. Wait 15 minutes for automatic timeout
2. Try opening the record again
3. Contact your system administrator

## Multi-Tab and Multi-Session Handling

### Multiple Browser Tabs
- Opening the same NC in multiple tabs can cause conflicts
- The system will warn you about multiple sessions
- Only one tab should be used for editing at a time

### Multiple Devices
- You can view the same NC on multiple devices
- Only one device can have edit access at a time
- The system will prompt you to choose which session to keep active

## Notifications and Alerts

### Email Notifications
You'll receive email alerts for:
- When a record you're waiting for becomes available
- If your lock is about to expire
- When someone requests access to a record you have locked

### In-App Notifications
Real-time notifications appear for:
- Lock status changes
- Record updates by other users
- System maintenance affecting locks

### Browser Notifications
Enable browser notifications to get alerts even when the application isn't active:
1. Go to Settings > Notifications
2. Enable "Browser Notifications"
3. Allow notifications when prompted by your browser

## Settings and Preferences

### Lock Timeout Settings
- Default: 30 minutes of inactivity
- Maximum: 2 hours
- Can be customized in User Preferences

### Auto-Refresh Options
- **Automatic**: Refresh every 5 minutes
- **On Focus**: Refresh when you return to the tab
- **Manual**: Only refresh when you click the button
- **Disabled**: No automatic refreshing

### Notification Preferences
- Email notifications: ON/OFF
- Browser notifications: ON/OFF
- Sound alerts: ON/OFF
- Notification frequency: Immediate/Hourly/Daily

## Keyboard Shortcuts

| Shortcut | Action |
|----------|---------|
| `Ctrl + R` | Refresh current record |
| `Ctrl + S` | Quick save (if record is locked by you) |
| `Ctrl + L` | Check lock status |
| `Esc` | Close warning dialogs |
| `F5` | Full page refresh |

## Mobile Usage

### Mobile App Behavior
- Touch the lock icon to see detailed status
- Swipe down to refresh record data
- Long-press for lock options menu

### Considerations for Mobile
- Smaller screen may not show full lock messages
- Touch "Details" to see complete lock information
- Mobile sessions timeout faster (15 minutes)

## Getting Help

### Quick Help
- Click the "?" icon next to any lock indicator
- Use the Help menu > "Record Locking"
- Access the built-in tutorial system

### Contact Support
If you experience persistent issues:
1. Note the NC number and time of the problem
2. Take a screenshot of any error messages
3. Contact IT Support with details

### Training Resources
- Online training modules available in the Training section
- Video tutorials for common scenarios
- Interactive practice environment for testing

## Frequently Asked Questions

**Q: How long do locks last?**
A: Locks automatically expire after 30 minutes of inactivity, or when you close the record.

**Q: Can I override someone else's lock?**
A: Only administrators can override locks. Regular users must wait for the lock to be released.

**Q: What happens if my browser crashes?**
A: The lock will automatically release after the timeout period (usually 15 minutes).

**Q: Can I work on different phases of the same NC simultaneously?**
A: No, the entire NC record is locked, not individual phases. This prevents data consistency issues.

**Q: Why am I getting lock warnings on records I just opened?**
A: Someone else may have updated the record between when you opened it and when you tried to edit it.

**Q: Can I see who else is viewing (not editing) a record?**
A: The system only tracks editing locks, not read-only viewers, for performance reasons.

## Tips for Power Users

### Workflow Optimization
- Use the NC List view to see lock status of multiple records
- Set up custom notifications for records you're monitoring
- Use the "Request Lock" feature to be notified when records become available

### Team Coordination
- Share your planned editing schedule with team members
- Use the comment system to indicate when you'll be done
- Consider using the "Reserve for Later" feature for records you'll need soon

### Advanced Features
- Use mass lock operations for batch processing
- Set up automated reports on lock usage patterns
- Configure custom timeout values for different types of work

This guide covers the essential aspects of using the NC Lock Management system. For technical details or administrative functions, please refer to the Administrator Guide or Developer Documentation.