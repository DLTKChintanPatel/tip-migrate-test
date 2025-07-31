# NC Lock Management FAQ

## Frequently Asked Questions

This comprehensive FAQ addresses the most common questions users have about the Non-Conformance (NC) Lock Management system.

## General Questions

### Q1: What is record locking and why do we need it?

**A:** Record locking is a safety feature that prevents multiple users from editing the same NC record simultaneously. Without it, users could overwrite each other's work, leading to data loss and confusion.

**Example scenario without locking:**
- User A opens NC-123 and starts adding defect information
- User B opens the same NC-123 and begins entering corrective actions
- User A saves their changes → User B's work is completely lost

With locking, only one person can edit at a time while others can still view the record.

---

### Q2: How do I know if a record is locked?

**A:** Look for the lock indicator at the top of the NC record:

- 🟢 **Green Lock**: You have editing access
- 🔴 **Red Lock**: Someone else is editing (read-only for you)
- 🟡 **Yellow Warning**: Conflict detected, action needed
- ⚪ **No Indicator**: Record is available for editing

You can also hover over the lock icon to see detailed information about who has the lock and when it was acquired.

---

### Q3: How long do locks last?

**A:** Locks automatically expire after 30 minutes of inactivity. The lock timer resets each time you:
- Click on a field
- Navigate between pages
- Save changes
- Perform any action within the record

Locks are also released when you:
- Close the record
- Navigate to a different record
- Log out
- Close your browser

---

### Q4: Can I see who has a record locked?

**A:** Yes! When you try to open a locked record, you'll see a message like:

```
🔴 LOCKED
Record is being edited by Sarah Johnson
Opened: 2:30 PM | Duration: 15 minutes
[View Read-Only] [Request Notification]
```

This shows you the person's name, when they started editing, and how long they've had the lock.

---

## Lock Acquisition and Release

### Q5: How do I get a lock on a record?

**A:** Locks are acquired automatically when you open an NC record for editing. You don't need to click anything special - just open the record and the system will attempt to lock it for you.

If the record is available, you'll see a green lock indicator. If it's already locked by someone else, you'll see a red indicator and options for what to do next.

---

### Q6: How do I release a lock when I'm done?

**A:** Locks are released automatically in most cases:
- **Navigate away**: Click on another record or menu item
- **Close tab/browser**: The lock releases when your session ends
- **Logout**: All your locks are released

**Manual release**: Click the green lock icon and select "Release Lock" if you want to free it immediately while staying in the system.

---

### Q7: I have a green lock but can't edit any fields. Why?

**A:** This usually indicates one of these issues:

1. **Permission problem**: Your user role may not have edit rights for this phase of the NC
2. **Browser issue**: Try refreshing the page (F5) or clearing your browser cache
3. **JavaScript error**: Check your browser's console (F12) for error messages
4. **Session expired**: Log out and log back in

If refreshing doesn't help, contact IT support with a screenshot of the issue.

---

### Q8: Can I have multiple records locked at once?

**A:** Yes, you can have up to 10 records locked simultaneously. However, it's recommended to:
- Work on one record at a time when possible
- Release locks promptly when finished
- Don't hoard locks that you're not actively using

The system tracks all your active locks, and you can see them in your user profile.

---

## Conflict Resolution

### Q9: What do I do when I see "Record has been updated by another user"?

**A:** This warning appears when someone else has modified the record while you were viewing it. You have several options:

1. **Refresh to Latest Version**: Accept their changes and lose any unsaved work
2. **Compare Changes**: See exactly what changed before deciding
3. **Keep My Changes**: Override their changes with yours (use carefully!)
4. **Merge Changes**: Combine both sets of changes (recommended when possible)

Always read the conflict details carefully before choosing an option.

---

### Q10: Someone else has the record locked, but I need to edit it urgently. What can I do?

**A:** You have several options:

**Immediate options:**
- **Contact the user directly**: Use the contact information shown in the lock message
- **Request notification**: Get alerted when the record becomes available
- **View read-only**: Access information without editing

**For true emergencies:**
- Contact your supervisor to determine if an override is justified
- Administrators can override locks, but this should be rare
- Document the business reason for any override

**Do not:**
- Try to force your way into the record
- Keep refreshing hoping the lock will disappear
- Work around the system

---

### Q11: I keep getting conflict warnings even though I'm the only one working on this record.

**A:** This often happens when you have multiple browser tabs or windows open for the same record. Here's how to fix it:

1. **Close duplicate tabs**: Keep only one tab open for each NC record
2. **Clear browser cache**: Old cached data can cause conflicts
3. **Use only one browser**: Don't switch between Chrome, Firefox, etc. for the same record
4. **Check for mobile sessions**: Make sure you're not logged in on your phone/tablet too

If problems persist after closing duplicates, try logging out completely and logging back in.

---

### Q12: What's the difference between "Merge Changes" and "Keep My Changes"?

**A:** 

**Merge Changes** (Recommended):
- Combines your work with the other person's work
- Preserves everyone's effort
- System shows you both versions and helps combine them
- Takes a bit more time but avoids data loss

**Keep My Changes** (Use Carefully):
- Overwrites the other person's work with yours
- Their changes are completely lost
- Only use when you're certain your version is correct
- Always add a comment explaining why you overrode

**Example:**
- You added defect codes → They added root cause analysis → **Merge** keeps both
- You corrected wrong supplier info → They added to wrong supplier → **Keep yours** if you're sure

---

## Technical Issues

### Q13: The system says I'm not connected to the server. What should I do?

**A:** This indicates a network or WebSocket connection problem:

**Immediate steps:**
1. Check your internet connection (try loading another website)
2. Refresh the page (F5)
3. Try closing and reopening your browser
4. Clear browser cache and cookies

**If problem persists:**
- Try a different browser
- Disable VPN if you're using one
- Contact IT support - there may be a server issue

**Warning**: Don't continue working if you see connection errors, as your changes might not save properly.

---

### Q14: My browser is running very slowly when I use the lock system.

**A:** Performance issues can have several causes:

**Browser-related:**
- Close unused tabs (keep only what you need)
- Clear browser cache and cookies
- Disable unnecessary browser extensions
- Update to the latest browser version

**System-related:**
- Close other applications to free up memory
- Check if your computer is running automatic updates
- Restart your browser periodically

**Network-related:**
- Test your internet speed
- Use a wired connection instead of WiFi if possible
- Close streaming services or large downloads

If problems persist, contact IT support with details about your setup.

---

### Q15: I'm getting JavaScript errors in my browser console.

**A:** JavaScript errors can break the lock system functionality:

**First try:**
1. Refresh the page (Ctrl+F5 for hard refresh)
2. Clear browser cache completely
3. Disable browser extensions temporarily
4. Try incognito/private browsing mode

**If errors continue:**
- Take a screenshot of the error message
- Note exactly what you were doing when it occurred
- Contact IT support immediately

**Do not ignore JavaScript errors** - they can cause data loss or system instability.

---

## Workflow and Best Practices

### Q16: Can I work on different phases of the same NC simultaneously?

**A:** No, the entire NC record is locked as a unit, not individual phases. This prevents data consistency issues that could occur if different people were editing related sections at the same time.

**Alternative approaches:**
- Coordinate with team members on timing
- Use comments to communicate about planned changes
- Work on different NCs while waiting for access
- Use the notification system to know when records become available

---

### Q17: How should I coordinate with my team when we all need to work on the same NCs?

**A:** Here are some effective strategies:

**Communication:**
- Discuss daily priorities in team meetings
- Use NC comments to indicate your plans
- Share estimated completion times
- Set up group notifications for high-priority records

**Scheduling:**
- Plan who works on what during which hours
- Use the "Request Notification" feature for records you need later
- Process available records first, queue locked ones for later
- Consider working different shifts if possible

**Tools:**
- Use the NC List view to see lock status across multiple records
- Set up email notifications for when records become available
- Use the team dashboard to see everyone's active locks

---

### Q18: Is it better to save frequently or wait until I'm completely done?

**A:** **Save frequently** is the better approach:

**Benefits of frequent saving:**
- Protects your work from browser crashes or network issues
- Extends your lock timeout (resets the 30-minute timer)
- Creates audit trail of your progress
- Reduces the amount of work lost if conflicts occur

**Recommended frequency:**
- Save after completing each major section
- Save before taking breaks or switching tasks
- Save before navigating between phases
- Save at least every 10-15 minutes of active work

**Don't worry about:** "Over-saving" - the system is designed to handle frequent saves efficiently.

---

### Q19: What should I do if I need to take a long break while working on a record?

**A:** If you need to step away for more than 30 minutes:

**Option 1: Release the lock (Recommended)**
- Save your current work
- Click the lock icon and select "Release Lock"
- Set up a notification to know when you can resume
- This allows others to work if needed

**Option 2: Keep the lock**
- Only if the work is truly urgent and can't wait
- Add a comment explaining why you're keeping it locked
- Inform team members of your expected return time
- Make sure you'll be back before the lock expires (30 minutes)

**Never:** Just walk away without saving or communicating your plans.

---

## Mobile and Browser Issues

### Q20: Can I use the lock system on my mobile device?

**A:** Yes, but with limitations:

**What works:**
- Viewing locked records
- Checking lock status
- Receiving notifications
- Basic editing (with smaller screen considerations)

**What's challenging:**
- Smaller screen makes conflict resolution dialogs harder to use
- Touch interface may not work perfectly with all features
- Mobile network connections may be less stable

**Recommendations:**
- Use desktop/laptop for complex editing tasks
- Mobile is great for checking status and quick views
- Ensure strong WiFi connection when using mobile
- Consider using tablet instead of phone for better experience

---

### Q21: Which browsers work best with the lock system?

**A:** The system is tested and supported on:

**Fully Supported:**
- Chrome (latest version)
- Firefox (latest version)
- Microsoft Edge (latest version)
- Safari (latest version on Mac)

**Best Performance:**
- Chrome typically offers the best performance
- Firefox is excellent for power users
- Edge works well in corporate environments

**To avoid:**
- Internet Explorer (no longer supported)
- Very old browser versions
- Heavily modified browsers with many extensions

**Tips:**
- Keep your browser updated
- Disable unnecessary extensions
- Use standard browser settings (avoid extreme privacy modes that might break functionality)

---

### Q22: The system works on my computer but not on my colleague's. Why?

**A:** Computer-specific issues often relate to:

**Browser Differences:**
- Different browsers or versions
- Different extension sets
- Different security settings
- Different cache/cookie status

**Network Differences:**
- Different internet connections
- VPN usage
- Firewall settings
- Proxy configurations

**System Differences:**
- Operating system versions
- Antivirus software interference
- Corporate security policies
- User account permissions

**Troubleshooting steps:**
1. Try the same browser and version
2. Test from the same network location
3. Compare browser extension lists
4. Check with IT about policy differences

---

## Administrative and Policy Questions

### Q23: Who can override locks in emergency situations?

**A:** Lock override permissions are typically granted to:

**Administrators:**
- IT system administrators
- Department supervisors
- Quality assurance managers

**Override Process:**
1. Justification must be documented
2. Original lock holder should be notified when possible
3. Override action is logged in the audit trail
4. Business reason must be recorded

**Valid reasons for override:**
- True emergencies affecting customer deliveries
- System troubleshooting requirements
- Abandoned locks from terminated employees
- Technical recovery situations

**Invalid reasons:**
- Convenience or impatience
- Normal business deadlines
- Personal preferences
- Lack of coordination

---

### Q24: How long are lock records kept in the system?

**A:** Lock data retention follows this schedule:

**Active Locks:**
- Kept until released or expired
- Visible in real-time system status

**Lock History:**
- 90 days of detailed history
- Includes who, when, duration, and outcomes
- Used for troubleshooting and analysis

**Audit Trail:**
- 1 year of audit records
- All lock acquisitions, releases, and overrides
- Required for compliance and investigation

**Archived Data:**
- Older records moved to long-term storage
- Available upon request for investigations
- Retained per company data retention policy

---

### Q25: Is there a limit to how many records I can have locked?

**A:** Yes, there are limits to ensure fair system usage:

**Per User Limits:**
- Maximum 10 concurrent locks per user
- Locks older than 2 hours are automatically reviewed
- Excessive lock usage may trigger admin notification

**Business Unit Limits:**
- Each business unit has a total lock capacity
- Prevents one group from monopolizing the system
- Admins can adjust limits based on business needs

**Performance Limits:**
- System monitors overall lock volume
- Automatic scaling adjusts to handle peak usage
- Very high usage may activate queue management

**Best Practice:**
Even though you can have 10 locks, it's better to work with fewer (3-5) and release them promptly when done.

---

## Data Security and Compliance

### Q26: Are lock activities tracked for compliance purposes?

**A:** Yes, comprehensive tracking is maintained:

**What's Logged:**
- Every lock acquisition with timestamp and user ID
- All lock releases (automatic and manual)
- Lock conflicts and how they were resolved
- Administrative overrides with justification
- System errors and recovery actions

**Compliance Uses:**
- Audit trail for regulatory reviews
- Investigation of data integrity issues
- Performance analysis and optimization
- Training needs identification
- Security incident investigation

**Data Protection:**
- All logs are encrypted
- Access restricted to authorized personnel
- Retention follows company data policy
- Regular backups ensure availability

---

### Q27: What happens to locks when someone leaves the company?

**A:** When an employee is terminated or leaves:

**Immediate Actions:**
- All active locks are automatically released
- System access is disabled
- Audit trail records the administrative release
- Affected records become available to other users

**Notification Process:**
- Users waiting for those records are notified
- Team members are informed of newly available records
- Any collaborative work is flagged for review

**Data Integrity:**
- All changes made before termination remain valid
- Audit trail preserves history of their lock activities
- No data is lost or modified during the release process

---

## Getting Help

### Q28: I've tried everything in this FAQ but still have problems. What now?

**A:** If self-help isn't working:

**Contact IT Support with:**
- Your username and the current time
- The specific NC record number(s) affected
- Exact error messages (screenshots are best)
- What you were trying to do when the problem occurred
- Which troubleshooting steps you've already tried

**For Urgent Issues:**
- Call the IT support hotline
- Explain the business impact
- Request priority handling if appropriate

**For Training Needs:**
- Contact your supervisor about additional training
- Request one-on-one coaching session
- Join the next group training session

---

### Q29: How can I suggest improvements to the lock system?

**A:** We welcome user feedback for system improvements:

**Feedback Channels:**
- Submit suggestions through the Help menu
- Participate in user feedback surveys
- Join user advisory group meetings
- Contact your department representative

**Types of Feedback:**
- Feature requests
- Workflow improvements
- User interface enhancements
- Performance optimizations
- Training program suggestions

**What Happens to Suggestions:**
- All feedback is reviewed monthly
- Feasible improvements are prioritized
- Major changes go through business case review
- Implementation timeline depends on complexity and resources

---

### Q30: Where can I find additional training resources?

**A:** Multiple training resources are available:

**Built-in Help:**
- Click the "?" icon next to any lock indicator
- Use Help menu > "Record Locking Guide"
- Access context-sensitive help throughout the system

**Formal Training:**
- Monthly new user training sessions
- Advanced user workshops
- Power user certification program
- One-on-one coaching available

**Self-Service Resources:**
- Video tutorial library in the Training section
- Interactive practice environment
- Downloadable quick reference guides
- FAQ database with searchable solutions

**Peer Support:**
- User community forum
- Department power users
- Lunch-and-learn sessions
- Best practices sharing meetings

---

## Quick Reference

### Emergency Contacts
- **IT Support Hotline:** [Phone Number]
- **After-hours Support:** [Phone Number]
- **Email Support:** [Email Address]

### Key Keyboard Shortcuts
- `Ctrl + L`: Check lock status
- `Ctrl + R`: Refresh record data
- `F5`: Full page refresh
- `Esc`: Close warning dialogs

### Lock Status Icons Quick Guide
- 🟢 = You can edit
- 🔴 = Someone else is editing
- 🟡 = Conflict needs resolution
- ⚪ = Available for editing

### When to Escalate
- System-wide problems affecting multiple users
- Data integrity concerns
- Security-related issues
- Problems persisting after following this FAQ

Remember: The lock management system is designed to help you avoid data loss and work more efficiently. When in doubt, ask for help rather than trying to work around the system!