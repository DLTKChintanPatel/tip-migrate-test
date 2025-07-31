# NC Lock Management Error Codes Reference

## Overview

This reference guide provides comprehensive information about error codes that can occur in the NC Lock Management system, including their meanings, causes, and recommended solutions.

## Error Code Categories

### Authentication and Authorization Errors (AUTH-xxx)

#### AUTH-001: Invalid Session
**Message:** "Your session has expired. Please log in again."

**Cause:** User session has timed out or been invalidated

**User Action:**
1. Log out completely
2. Clear browser cache and cookies
3. Log in again
4. Try the lock operation again

**Admin Action:**
- Check session timeout configuration
- Verify session storage (Redis/database) is functioning
- Review user session logs for anomalies

---

#### AUTH-002: Permission Denied
**Message:** "You don't have permission to perform this action."

**Cause:** User lacks required permissions for lock operations

**User Action:**
- Contact your supervisor or system administrator
- Verify you have the correct role assignments
- Check if your permissions have changed recently

**Admin Action:**
```sql
-- Check user permissions
SELECT u.user_id, u.role, p.permission_name
FROM users u
JOIN user_roles ur ON u.user_id = ur.user_id
JOIN role_permissions rp ON ur.role_id = rp.role_id
JOIN permissions p ON rp.permission_id = p.permission_id
WHERE u.user_id = 'problem_user_id';

-- Grant necessary permissions
INSERT INTO user_permissions (user_id, permission, granted_by, granted_date)
VALUES ('user_id', 'RECORD_LOCK', 'admin_user', NOW());
```

---

#### AUTH-003: Token Validation Failed
**Message:** "Authentication token is invalid or corrupted."

**Cause:** JWT token corruption or tampering

**User Action:**
1. Log out and log back in
2. Clear all browser data for the application
3. Try a different browser
4. Contact IT if problem persists

**Admin Action:**
- Check JWT secret key configuration
- Verify token signing and validation logic
- Review authentication service logs
- Consider rotating JWT secrets if compromise suspected

---

### Lock Conflict Errors (LOCK-xxx)

#### LOCK-001: Record Already Locked
**Message:** "This record is currently locked by [User Name]."

**Cause:** Another user has an active lock on the requested record

**User Action:**
- Wait for the other user to finish
- Request notification when the record becomes available
- Contact the lock holder directly if urgent
- View the record in read-only mode

**Admin Action:**
```sql
-- Check lock details
SELECT locked_by, locked_by_name, date_locked, expiration_time, session_id
FROM record_locks 
WHERE module_code = 'NC' AND record_sn = 123456;

-- If lock is expired but not cleaned up
DELETE FROM record_locks 
WHERE expiration_time < NOW() AND lock_status = 'ACTIVE';
```

---

#### LOCK-002: Lock Acquisition Failed
**Message:** "Unable to acquire lock. Please try again."

**Cause:** Database or Redis connectivity issues during lock acquisition

**User Action:**
1. Wait 30 seconds and try again
2. Refresh the page and retry
3. Check your network connection
4. Contact IT support if problem persists

**Admin Action:**
```bash
# Check Redis connectivity
redis-cli ping

# Check database connections
mysql -u lockuser -p -e "SELECT 1;"

# Monitor lock acquisition failures
tail -f /var/log/tipqa/application.log | grep "LOCK-002"
```

---

#### LOCK-003: Lock Expired
**Message:** "Your lock on this record has expired."

**Cause:** User was inactive for more than the configured timeout period

**User Action:**
1. Save any unsaved work immediately
2. Try to re-acquire the lock
3. If changes are lost, check if auto-save preserved anything
4. Consider working more efficiently to avoid timeouts

**Admin Action:**
- Review timeout configuration for appropriateness
- Check if users need training on timeout policies
- Consider adjusting timeout values based on usage patterns

---

#### LOCK-004: Maximum Locks Exceeded
**Message:** "You have reached the maximum number of concurrent locks (10)."

**Cause:** User has too many records locked simultaneously

**User Action:**
1. Review your currently locked records
2. Release locks on records you're not actively using
3. Complete work on some records before starting new ones
4. Contact supervisor if you legitimately need more concurrent locks

**Admin Action:**
```sql
-- Check user's current locks
SELECT module_code, record_sn, date_locked
FROM record_locks 
WHERE locked_by = 'user_id' AND lock_status = 'ACTIVE'
ORDER BY date_locked;

-- Adjust user's lock limit if justified
UPDATE user_settings 
SET max_concurrent_locks = 15 
WHERE user_id = 'user_id';
```

---

#### LOCK-005: Lock Conflict During Save
**Message:** "Another user has modified this record while you were editing."

**Cause:** Concurrent modification detected during save operation

**User Action:**
1. Review the conflict resolution options presented
2. Choose to merge changes, accept latest, or keep yours
3. Add comments explaining your resolution choice
4. Save the resolved version

**Admin Action:**
- Monitor frequency of conflicts to identify problematic workflows
- Provide additional user training on conflict resolution
- Consider workflow changes to reduce concurrent editing

---

### System Errors (SYS-xxx)

#### SYS-001: Database Connection Lost
**Message:** "Database connection lost. Your changes may not be saved."

**Cause:** Database server connectivity issues

**User Action:**
1. **DO NOT CONTINUE WORKING** until connection is restored
2. Save a local copy of any unsaved work
3. Wait for system restoration message
4. Contact IT support immediately

**Admin Action:**
```bash
# Check database server status
systemctl status mysql

# Check connection pool
mysql -u admin -p -e "SHOW PROCESSLIST;"

# Restart application servers if needed
systemctl restart tomcat

# Monitor database logs
tail -f /var/log/mysql/error.log
```

---

#### SYS-002: Redis Connection Failed
**Message:** "Real-time updates are temporarily unavailable."

**Cause:** Redis server connectivity or performance issues

**User Action:**
- You can continue working, but won't receive real-time lock updates
- Refresh pages manually to check lock status
- Be extra careful about lock conflicts
- Contact IT support to report the issue

**Admin Action:**
```bash
# Check Redis status
systemctl status redis-server
redis-cli ping

# Check Redis memory and performance
redis-cli info memory
redis-cli info stats

# Restart Redis if needed
systemctl restart redis-server

# Clear Redis if corrupted
redis-cli FLUSHDB  # Use with caution!
```

---

#### SYS-003: WebSocket Connection Failed
**Message:** "Real-time notifications are not working."

**Cause:** WebSocket server or network connectivity issues

**User Action:**
- Manual refresh will still show current lock status
- You won't receive automatic notifications of lock changes
- Work more cautiously and check lock status frequently
- Try refreshing your browser

**Admin Action:**
```bash
# Check WebSocket server
netstat -tlnp | grep :8080
curl -I http://localhost:8080/health

# Test WebSocket connectivity
wscat -c ws://localhost:8080/ws/recordlock

# Check load balancer WebSocket configuration
nginx -t
systemctl reload nginx
```

---

#### SYS-004: Application Server Error
**Message:** "A server error occurred. Please try again."

**Cause:** Internal server error during lock operation

**User Action:**
1. Wait 1-2 minutes and try again
2. If error persists, refresh the page
3. Check if other users are experiencing similar issues
4. Contact IT support with exact error details

**Admin Action:**
```bash
# Check application logs
tail -f /var/log/tomcat/catalina.out
grep "SYS-004" /var/log/tipqa/application.log

# Check server resources
top
df -h
free -h

# Restart application if needed
systemctl restart tomcat
```

---

### Network and Connectivity Errors (NET-xxx)

#### NET-001: Network Timeout
**Message:** "Network request timed out. Please check your connection."

**Cause:** Slow or unstable network connection

**User Action:**
1. Check your internet connection stability
2. Try refreshing the page
3. Use a wired connection instead of WiFi if possible
4. Close other bandwidth-intensive applications

**Admin Action:**
- Check server response times
- Monitor network latency between client and server
- Verify load balancer health
- Review server performance metrics

---

#### NET-002: Connection Interrupted
**Message:** "Connection to server was interrupted."

**Cause:** Network connection lost during operation

**User Action:**
1. **Save any unsaved work locally** if possible
2. Check your network connection
3. Refresh the page once connection is restored
4. Verify your changes were saved before continuing

**Admin Action:**
- Investigate network infrastructure issues
- Check for server restarts or maintenance
- Review connection pooling configuration
- Monitor for DDoS or unusual traffic patterns

---

### Data Validation Errors (VAL-xxx)

#### VAL-001: Invalid Record Identifier
**Message:** "The specified record could not be found."

**Cause:** Record ID is invalid or record has been deleted

**User Action:**
1. Verify you're using the correct NC number
2. Check if the record exists in the system
3. Ensure you have permission to access this record
4. Contact administrator if record should exist

**Admin Action:**
```sql
-- Verify record exists
SELECT * FROM nonconformance WHERE ncsn = 123456;

-- Check if record was deleted
SELECT * FROM audit_trail 
WHERE table_name = 'nonconformance' 
AND record_id = 123456 
AND action = 'DELETE';
```

---

#### VAL-002: Invalid Business Unit
**Message:** "Invalid business unit specified."

**Cause:** Business unit code doesn't exist or user lacks access

**User Action:**
- Verify the business unit code is correct
- Check with administrator about your business unit access
- Ensure you're not trying to access restricted data

**Admin Action:**
```sql
-- Check business unit exists
SELECT * FROM business_units WHERE unit_code = 'INVALID_UNIT';

-- Verify user has access to business unit
SELECT * FROM user_business_units 
WHERE user_id = 'user_id' AND business_unit = 'UNIT_CODE';
```

---

### Performance Errors (PERF-xxx)

#### PERF-001: System Overloaded
**Message:** "System is currently experiencing high load. Please try again shortly."

**Cause:** Too many concurrent users or operations

**User Action:**
1. Wait 2-3 minutes before trying again
2. Work during off-peak hours if possible
3. Process records in smaller batches
4. Contact administrator if this happens frequently

**Admin Action:**
```bash
# Check system load
uptime
top

# Check active database connections
mysql -u admin -p -e "SHOW PROCESSLIST;" | wc -l

# Monitor lock operations
SELECT COUNT(*) FROM record_locks WHERE lock_status = 'ACTIVE';

# Scale up resources if needed
```

---

#### PERF-002: Lock Operation Timeout
**Message:** "Lock operation timed out. Please try again."

**Cause:** Database or Redis response too slow

**User Action:**
1. Wait 30 seconds and try again
2. Check your network connection
3. Try during less busy times
4. Contact IT if problem persists

**Admin Action:**
- Check database query performance
- Monitor Redis response times
- Review slow query logs
- Optimize database indexes if needed

---

## Error Resolution Flowchart

```mermaid
flowchart TD
    A[User Encounters Error] --> B{Error Code Category}
    
    B -->|AUTH-xxx| C[Authentication Issue]
    B -->|LOCK-xxx| D[Lock Conflict]
    B -->|SYS-xxx| E[System Problem]
    B -->|NET-xxx| F[Network Issue]
    B -->|VAL-xxx| G[Data Problem]
    B -->|PERF-xxx| H[Performance Issue]
    
    C --> C1[Log out and back in]
    C1 --> C2{Resolved?}
    C2 -->|No| C3[Contact Administrator]
    
    D --> D1[Check lock status]
    D1 --> D2[Try resolution options]
    D2 --> D3{Resolved?}
    D3 -->|No| D4[Escalate if urgent]
    
    E --> E1[Wait and retry]
    E1 --> E2{Resolved?}
    E2 -->|No| E3[Contact IT Support]
    
    F --> F1[Check network connection]
    F1 --> F2[Refresh page]
    F2 --> F3{Resolved?}
    F3 -->|No| F4[Try different network]
    
    G --> G1[Verify data is correct]
    G1 --> G2{Data Valid?}
    G2 -->|No| G3[Correct data]
    G2 -->|Yes| G4[Contact Administrator]
    
    H --> H1[Wait for system recovery]
    H1 --> H2[Try during off-peak]
    H2 --> H3{Resolved?}
    H3 -->|No| H4[Contact Administrator]
```

## Diagnostic Tools for Administrators

### Database Queries for Error Investigation

```sql
-- Find recent errors by type
SELECT error_code, COUNT(*) as occurrence_count, MAX(timestamp) as last_seen
FROM error_log 
WHERE timestamp > DATE_SUB(NOW(), INTERVAL 24 HOUR)
GROUP BY error_code 
ORDER BY occurrence_count DESC;

-- Find users experiencing most errors
SELECT user_id, error_code, COUNT(*) as error_count
FROM error_log 
WHERE timestamp > DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY user_id, error_code 
HAVING error_count > 5
ORDER BY error_count DESC;

-- Check for system-wide issues
SELECT DATE(timestamp) as date, 
       HOUR(timestamp) as hour,
       error_code,
       COUNT(*) as errors
FROM error_log 
WHERE timestamp > DATE_SUB(NOW(), INTERVAL 7 DAY)
  AND error_code LIKE 'SYS-%'
GROUP BY DATE(timestamp), HOUR(timestamp), error_code
ORDER BY date DESC, hour DESC;
```

### Log Analysis Commands

```bash
# Find error patterns in application logs
grep -E "(AUTH-|LOCK-|SYS-|NET-|VAL-|PERF-)" /var/log/tipqa/application.log | \
  cut -d' ' -f3 | sort | uniq -c | sort -nr

# Monitor real-time errors
tail -f /var/log/tipqa/application.log | grep -E "ERROR|WARN"

# Check for specific error code
grep "LOCK-001" /var/log/tipqa/application.log | tail -20

# Analyze error frequency by hour
grep "$(date +%Y-%m-%d)" /var/log/tipqa/application.log | \
  grep ERROR | cut -d' ' -f2 | cut -d: -f1 | sort | uniq -c
```

### Monitoring Scripts

```bash
#!/bin/bash
# error-monitor.sh - Monitor for critical errors

CRITICAL_ERRORS="SYS-001 SYS-002 SYS-004"
LOG_FILE="/var/log/tipqa/application.log"
ALERT_EMAIL="admin@company.com"

for error in $CRITICAL_ERRORS; do
    count=$(grep "$error" "$LOG_FILE" | grep "$(date +%Y-%m-%d)" | wc -l)
    if [ "$count" -gt 10 ]; then
        echo "ALERT: $error occurred $count times today" | \
        mail -s "Critical Error Alert: $error" "$ALERT_EMAIL"
    fi
done
```

## Error Prevention Best Practices

### For Users
1. **Save work frequently** to avoid losing data during errors
2. **Use stable network connections** when possible
3. **Close records when finished** to prevent timeout errors
4. **Report recurring errors** to help identify system issues
5. **Follow conflict resolution procedures** carefully

### For Administrators
1. **Monitor error logs daily** for patterns and trends
2. **Set up automated alerting** for critical errors
3. **Maintain system health** through regular maintenance
4. **Document resolution procedures** for common errors
5. **Train users** on proper error handling

### For Developers
1. **Implement proper error handling** in all lock operations
2. **Use appropriate timeout values** for network operations
3. **Log errors with sufficient context** for troubleshooting
4. **Provide user-friendly error messages** with clear next steps
5. **Test error scenarios** during development and QA

## Error Code Quick Reference Card

Print this reference card for quick access:

| Code | Category | Severity | Typical Cause | User Action |
|------|----------|----------|---------------|-------------|
| AUTH-001 | Session | Medium | Session expired | Re-login |
| AUTH-002 | Permission | High | Access denied | Contact admin |
| LOCK-001 | Conflict | Low | Record locked | Wait or notify |
| LOCK-002 | System | Medium | Lock failed | Retry |
| LOCK-003 | Timeout | Low | Lock expired | Re-acquire |
| SYS-001 | Database | Critical | DB connection | Stop work, call IT |
| SYS-002 | Redis | Medium | Cache unavailable | Continue carefully |
| NET-001 | Network | Medium | Slow connection | Check network |
| VAL-001 | Data | Medium | Invalid record | Verify data |
| PERF-001 | Load | High | System overloaded | Wait and retry |

**Remember:** When in doubt about any error, it's better to ask for help than to continue working and potentially cause data loss or system issues.