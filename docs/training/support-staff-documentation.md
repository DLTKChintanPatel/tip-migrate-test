# NC Lock Management Support Staff Documentation

## Overview

This documentation provides support staff with comprehensive guidance for assisting users with NC Lock Management system issues. It includes diagnostic procedures, common solutions, and escalation guidelines.

## Support Role and Responsibilities

### Primary Responsibilities
- Diagnose and resolve lock-related user issues
- Provide technical assistance for lock conflicts
- Educate users on proper lock management practices
- Escalate complex issues to appropriate teams
- Document issues and solutions for knowledge base

### Secondary Responsibilities
- Monitor system health for lock-related problems
- Analyze lock usage patterns and identify optimization opportunities
- Assist with user training and onboarding
- Maintain support documentation and procedures

## Common Support Scenarios

### Scenario 1: "I Can't Edit This Record"

#### User Symptoms
- Fields appear grayed out or read-only
- Save button is disabled
- Error message: "You don't have permission to edit this record"

#### Diagnostic Questions
1. What color is the lock indicator at the top of the record?
2. Are you seeing any error messages? (Ask for screenshot)
3. How long ago did you open this record?
4. Have you been working on other records today?
5. Are you using multiple browser tabs for the same system?

#### Diagnostic Steps
```bash
# Check user's current lock status
SELECT * FROM record_locks 
WHERE locked_by = 'user_id' 
AND lock_status = 'ACTIVE';

# Check if record is locked by someone else
SELECT locked_by, locked_by_name, date_locked, session_id
FROM record_locks 
WHERE module_code = 'NC' 
AND record_sn = 123456 
AND lock_status = 'ACTIVE';

# Verify user session is valid
SELECT session_id, last_activity, expiration_time
FROM user_sessions 
WHERE user_id = 'user_id';
```

#### Common Solutions

**Solution 1: Session Expired**
```
Issue: User session timed out, but they didn't realize
Steps:
1. Ask user to log out completely
2. Clear browser cache and cookies
3. Log back in and try again
4. If problem persists, check server session configuration
```

**Solution 2: Multiple Browser Sessions**
```
Issue: User has same record open in multiple tabs/windows
Steps:
1. Ask user to close all browser tabs except one
2. Refresh the remaining tab
3. Try editing again
4. Educate user about single-session editing
```

**Solution 3: Lock Held by Another User**
```
Issue: Record genuinely locked by someone else
Steps:
1. Identify who has the lock (provide name and contact info)
2. Explain options: wait, request notification, view read-only
3. If urgent, help coordinate with lock holder
4. For emergency override, escalate to supervisor
```

### Scenario 2: "My Changes Keep Getting Lost"

#### User Symptoms
- Changes disappear after saving
- Data reverts to previous values
- Conflict warnings appear but user doesn't understand them

#### Diagnostic Questions
1. Are you getting any warning messages before your changes disappear?
2. Are other people working on the same record?
3. How often are you saving your work?
4. What specific fields are losing data?

#### Investigation Process
```sql
-- Check recent audit trail for the record
SELECT * FROM record_lock_audit 
WHERE record_sn = 123456 
AND action_timestamp > DATE_SUB(NOW(), INTERVAL 2 HOUR)
ORDER BY action_timestamp DESC;

-- Look for conflicting changes
SELECT user_id, user_name, action_type, action_timestamp, additional_data
FROM record_lock_audit 
WHERE record_sn = 123456 
AND action_timestamp > DATE_SUB(NOW(), INTERVAL 1 HOUR);
```

#### Resolution Steps

**Step 1: Identify the Conflict Pattern**
- Multiple users editing simultaneously
- User ignoring conflict warnings
- Data synchronization issues

**Step 2: Educate on Conflict Resolution**
- Walk through conflict resolution dialog
- Explain merge vs. overwrite options
- Demonstrate proper conflict handling

**Step 3: Implement Prevention**
- Set up proper notifications
- Recommend work scheduling with team
- Suggest more frequent saves

### Scenario 3: "The System Says Someone Else is Editing, But They're Not"

#### User Symptoms
- Record shows locked by another user
- Other user claims they're not editing it
- Lock has been active for unusually long time

#### Investigation Process
```sql
-- Check lock details
SELECT 
    locked_by,
    locked_by_name,
    date_locked,
    expiration_time,
    session_id,
    TIMESTAMPDIFF(MINUTE, date_locked, NOW()) as minutes_locked
FROM record_locks 
WHERE module_code = 'NC' 
AND record_sn = 123456;

-- Verify session status
SELECT 
    s.session_id,
    s.user_id,
    s.last_activity,
    s.is_active,
    TIMESTAMPDIFF(MINUTE, s.last_activity, NOW()) as minutes_inactive
FROM user_sessions s
JOIN record_locks rl ON s.session_id = rl.session_id
WHERE rl.record_sn = 123456;
```

#### Resolution Options

**Option 1: Expired Session (Most Common)**
```sql
-- Clean up expired lock
DELETE FROM record_locks 
WHERE record_sn = 123456 
AND expiration_time < NOW();

-- Clear Redis cache
redis-cli DEL lock:NC:123456:MAIN
```

**Option 2: Zombie Session**
```sql
-- Force release stuck lock
UPDATE record_locks 
SET lock_status = 'RELEASED_BY_ADMIN', 
    updated_date = NOW()
WHERE record_sn = 123456;

-- Log the admin action
INSERT INTO record_lock_audit 
(action_type, module_code, record_sn, business_unit, user_id, user_name, session_id, additional_data)
VALUES ('ADMIN_OVERRIDE', 'NC', 123456, 'MAIN', 'support_staff', 'Support Staff', 'admin_session', 
        '{"reason": "Zombie session cleanup", "original_user": "stuck_user_id"}');
```

## Advanced Troubleshooting

### Network Connectivity Issues

#### Symptoms
- Intermittent lock failures
- WebSocket connection drops
- Users report "connection lost" messages

#### Diagnostic Tools
```bash
# Check WebSocket connectivity from user's perspective
wscat -c ws://tipqa-server:8080/ws/recordlock

# Monitor network latency
ping tipqa-server
traceroute tipqa-server

# Check load balancer health
curl -I http://load-balancer/health/recordlock
```

#### Resolution Steps
1. **Client-Side Issues:**
   - Check user's firewall settings
   - Verify proxy configuration
   - Test with different network connection

2. **Server-Side Issues:**
   - Restart WebSocket service
   - Check load balancer configuration
   - Verify Redis connectivity

### Performance Issues

#### Symptoms
- Slow lock acquisition
- Timeouts when checking lock status
- UI becomes unresponsive during lock operations

#### Performance Diagnostics
```sql
-- Check for slow queries
SELECT * FROM information_schema.PROCESSLIST 
WHERE TIME > 5 AND COMMAND != 'Sleep';

-- Analyze lock table performance
EXPLAIN SELECT * FROM record_locks 
WHERE module_code = 'NC' AND business_unit = 'MAIN';

-- Check Redis performance
redis-cli --latency -h redis-server -p 6379
```

#### Optimization Steps
1. **Database Optimization:**
   ```sql
   -- Add missing indexes
   CREATE INDEX idx_record_locks_module_unit ON record_locks(module_code, business_unit);
   
   -- Update table statistics
   ANALYZE TABLE record_locks;
   ```

2. **Redis Optimization:**
   ```bash
   # Check Redis memory usage
   redis-cli info memory
   
   # Clear expired keys
   redis-cli --scan --pattern "lock:*" | xargs redis-cli del
   ```

## User Education and Training

### Common User Mistakes

#### Mistake 1: Leaving Records Open
**Problem:** Users open records and forget about them, blocking others
**Education:**
- Explain 30-minute timeout policy
- Show how to check active locks
- Demonstrate proper record closing

#### Mistake 2: Ignoring Conflict Warnings
**Problem:** Users dismiss warnings without reading them
**Education:**
- Walk through real conflict scenario
- Explain consequences of ignoring warnings
- Practice conflict resolution together

#### Mistake 3: Multiple Tab Usage
**Problem:** Users open same record in multiple browser tabs
**Education:**
- Demonstrate the confusion this causes
- Show proper single-tab workflow
- Explain technical reasons for the limitation

### Training Techniques

#### Screen Sharing Sessions
```markdown
## Screen Sharing Checklist
- [ ] User has stable internet connection
- [ ] Screen sharing software is working
- [ ] User can see cursor and highlights
- [ ] Audio is clear for both parties
- [ ] Have user perform actions, don't just show them
```

#### Step-by-Step Guidance
```markdown
## Guidance Script Template
1. "Let's start by opening the record you're having trouble with"
2. "Can you see the lock indicator at the top? What color is it?"
3. "Now let's try [specific action]. What happens when you click there?"
4. "Great! Now let's understand why that happened..."
5. "Can you try the same steps with a different record to practice?"
```

## Escalation Procedures

### Level 1: Support Staff (You)
**Handle:**
- Basic lock conflicts
- User education
- Simple troubleshooting
- Documentation of issues

**Escalate When:**
- System-wide lock failures
- Database performance issues
- Security concerns
- Repeated user problems despite training

### Level 2: Technical Team
**Handles:**
- Server configuration issues
- Database optimization
- WebSocket connectivity problems
- Performance tuning

**Escalate When:**
- Hardware failures
- Security breaches
- Major system changes needed
- Vendor support required

### Level 3: Management
**Handles:**
- Policy decisions
- Resource allocation
- Vendor relationships
- Business impact decisions

### Escalation Information Template

```markdown
## Escalation Report Template

**Issue Summary:** [Brief description]
**Affected Users:** [Number and names if small group]
**Business Impact:** [High/Medium/Low and description]
**Timeline:** [When did it start?]
**Steps Taken:** [What you've already tried]
**Error Messages:** [Exact text or screenshots]
**System Information:** [Browser, OS, network if relevant]
**Urgency:** [Why this needs immediate attention]
**Recommended Next Steps:** [Your suggestions]
```

## Documentation and Knowledge Management

### Case Documentation

#### Required Information for Each Case
```json
{
  "case_id": "LOCK-2025-001",
  "date_opened": "2025-07-31T10:30:00Z",
  "user_id": "john.smith",
  "issue_category": "Lock Conflict",
  "symptoms": ["Cannot edit record", "Red lock indicator"],
  "diagnosis": "Record locked by another user",
  "resolution": "Contacted lock holder, coordinated handoff",
  "time_to_resolve": "15 minutes",
  "escalated": false,
  "user_satisfied": true,
  "follow_up_needed": false
}
```

#### Knowledge Base Updates
- Document new issues and solutions
- Update procedures based on lessons learned
- Create FAQ entries for common problems
- Review and update documentation monthly

### Performance Metrics

#### Track These Metrics
- **Response Time:** How quickly you respond to user requests
- **Resolution Time:** How long it takes to resolve issues
- **First-Call Resolution:** Percentage of issues resolved without escalation
- **User Satisfaction:** Post-resolution survey scores
- **Knowledge Base Usage:** How often documented solutions are used

#### Monthly Reporting
```markdown
## Monthly Support Report Template

### Issue Volume
- Total cases: X
- Lock conflicts: X%
- Technical issues: X%
- User education: X%

### Performance
- Average response time: X minutes
- Average resolution time: X hours
- First-call resolution rate: X%
- Escalation rate: X%

### Top Issues
1. [Most common issue and resolution]
2. [Second most common issue]
3. [Third most common issue]

### Recommendations
- [Process improvements]
- [Training needs]
- [System enhancements]
```

## Tools and Resources

### Support Tools

#### Database Query Tools
```sql
-- Quick lock status check
SELECT 
    CONCAT(module_code, '-', record_sn) as record_id,
    locked_by_name,
    date_locked,
    TIMESTAMPDIFF(MINUTE, date_locked, NOW()) as duration_minutes
FROM record_locks 
WHERE lock_status = 'ACTIVE'
ORDER BY date_locked;

-- User's current locks
SELECT 
    CONCAT(module_code, '-', record_sn) as record_id,
    date_locked,
    expiration_time
FROM record_locks 
WHERE locked_by = 'user_id' 
AND lock_status = 'ACTIVE';
```

#### Browser Testing Bookmarks
- Chrome Incognito: `chrome://settings/help`
- Firefox Private: `about:privatebrowsing`
- Edge InPrivate: `edge://settings/help`
- Clear Cache Tools: Browser-specific shortcuts

#### Communication Templates

**Email Template: Lock Release Request**
```
Subject: Lock Release Request for NC-{record_number}

Hi {lock_holder_name},

{user_name} needs to work on NC-{record_number}, which is currently locked 
by your session (since {lock_time}). 

Could you please:
1. Save any current work on this record
2. Close the record when you're finished
3. Reply to let us know when it's available

If you're not actively working on it, you can release the lock by clicking 
the lock icon and selecting "Release Lock."

Thanks for your cooperation!

{your_name}
IT Support
```

**Chat Template: Basic Troubleshooting**
```
Hi! I see you're having trouble with record locking. Let's get this sorted out quickly.

Can you please:
1. Take a screenshot of the record showing the lock indicator
2. Tell me the NC number you're trying to edit
3. Let me know if you're seeing any error messages

I'll check the system on my end while you gather that info.
```

### Reference Links

#### Internal Resources
- Lock Management User Guide: `/docs/user/nc-lock-management-guide.md`
- System Configuration: `/docs/admin/system-configuration-guide.md`
- API Documentation: `/docs/technical/api-reference.md`
- Troubleshooting Procedures: `/docs/admin/troubleshooting-procedures.md`

#### External Resources
- Browser Support Pages: [Browser-specific help links]
- Network Testing Tools: [Speed test and connectivity tools]
- Screen Sharing Software: [Remote support tool documentation]

Remember: Your role is to help users succeed, not just fix problems. Every support interaction is an opportunity to improve user competency and system adoption.