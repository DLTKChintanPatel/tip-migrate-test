# NC Record Lock Management System - Implementation Guide

## Overview
This document provides a comprehensive guide for implementing the NC Record Lock Management System designed to prevent data overwrites in multi-user environments.

## Problem Solved
**Scenario:** Multiple users editing the same NC record simultaneously
- User A opens NC 12345, makes changes but keeps screen open
- User B opens same NC 12345, makes different changes, saves
- User A then saves, completely overwriting User B's changes

**Solution:** Record-level locking with optimistic concurrency control and version tracking

## Architecture Components

### Core Tables

#### 1. NC_RECORD_LOCKS
Manages active locks on NC records.

**Key Fields:**
- `LOCK_ID`: Primary key (auto-generated)
- `NCSN`: NC Serial Number being locked
- `LOCK_TYPE`: 'READ', 'WRITE', or 'EDIT'
- `LOCK_STATUS`: 'ACTIVE', 'EXPIRED', or 'RELEASED'
- `SESSION_ID`: User's session identifier
- `USER_ID`: User who owns the lock
- `EXPIRY_TIME`: When lock expires (prevents orphaned locks)

#### 2. NC_RECORD_VERSIONS
Tracks version history for optimistic locking.

**Key Fields:**
- `NCSN`: NC Serial Number
- `VERSION_NUMBER`: Incremental version number
- `RECORD_CHECKSUM`: Hash of record content
- `IS_CURRENT`: 'Y' for current version, 'N' for historical

#### 3. NC_LOCK_HISTORY
Audit trail of all locking operations.

**Key Fields:**
- `ACTION_TYPE`: 'ACQUIRE', 'RELEASE', 'TIMEOUT', 'CONFLICT'
- `SUCCESS_FLAG`: 'Y' for successful operations
- `LOCK_DURATION_MS`: How long lock was held

### Core Procedures

#### ACQUIRE_NC_LOCK
Attempts to acquire a lock on an NC record.

**Parameters:**
- `p_ncsn`: NC Serial Number
- `p_lock_type`: Type of lock requested
- `p_session_id`: User's session ID
- `p_user_id`: User requesting lock
- `p_timeout_minutes`: Lock expiration timeout
- `p_result`: Output - 1=success, 0=conflict, -1=error
- `p_message`: Output - descriptive message

**Logic:**
1. Check for existing active locks
2. If no conflicts, create lock and version record  
3. If same session, renew existing lock
4. If different session, return conflict error
5. Log all attempts in history

#### RELEASE_NC_LOCK
Releases a lock held by a session.

**Logic:**
1. Verify lock ownership by session
2. Update lock status to 'RELEASED'
3. Calculate and log lock duration
4. Return success/failure status

#### CHECK_NC_VERSION_CONFLICT
Validates version before allowing saves.

**Logic:**
1. Get current version number for NCSN
2. Compare with expected version from client
3. Verify active lock exists for session
4. Return conflict status and current version

#### UPDATE_NC_VERSION
Creates new version record after successful save.

**Logic:**
1. Mark previous versions as not current
2. Create new version record with incremented number
3. Store checksum for future conflict detection

#### CLEANUP_EXPIRED_NC_LOCKS
Automated cleanup of expired locks.

**Logic:**
1. Find all locks past expiry time
2. Update status to 'EXPIRED'
3. Log timeout events in history
4. Return count of cleaned locks

## Integration Workflow

### Client-Side Integration

#### 1. Opening NC Record
```javascript
// When user opens NC record
const sessionId = getUserSessionId();
const result = await acquireLock(ncsn, 'EDIT', sessionId, userId);

if (result.success) {
    // Allow editing
    displayRecord(ncsn);
    currentVersion = result.version;
} else {
    // Show lock conflict message
    showMessage("Record is being edited by " + result.lockedBy);
    showReadOnlyMode();
}
```

#### 2. Saving NC Record
```javascript
// Before saving changes
const conflictCheck = await checkVersionConflict(ncsn, currentVersion, sessionId);

if (conflictCheck.hasConflict) {
    // Prompt user to refresh and merge changes
    showConflictDialog("Record was modified by another user. Refresh to see latest changes?");
} else {
    // Safe to save
    const saveResult = await saveRecord(ncsn, recordData);
    if (saveResult.success) {
        await updateVersion(ncsn, sessionId, userId, calculateChecksum(recordData));
        currentVersion = saveResult.newVersion;
    }
}
```

#### 3. Closing NC Record
```javascript
// When user closes NC or navigates away
await releaseLock(ncsn, sessionId, userId);
```

### Server-Side Integration

#### WebSocket/Real-time Notifications
```javascript
// Subscribe to lock events for record
websocket.subscribe(`nc_locks:${ncsn}`, (event) => {
    if (event.type === 'LOCK_ACQUIRED' && event.sessionId !== currentSessionId) {
        showNotification("Another user is now editing this record");
        switchToReadOnlyMode();
    }
    
    if (event.type === 'LOCK_RELEASED' && event.sessionId !== currentSessionId) {
        showNotification("Record is now available for editing");
    }
});
```

#### Redis Pub/Sub Integration
```javascript
// Publish lock events to Redis for WebSocket distribution
function publishLockEvent(ncsn, eventType, sessionId, userId) {
    redis.publish('lock_record', JSON.stringify({
        ncsn: ncsn,
        event: eventType,
        sessionId: sessionId,
        userId: userId,
        timestamp: new Date()
    }));
}
```

## Configuration and Deployment

### 1. Database Setup
```sql
-- Oracle: Run scripts in order
@o250730a.sql  -- Create tables
@o250730b.sql  -- Create sequences and indexes
@o250730c.sql  -- Create lock procedures
@o250730d.sql  -- Create conflict detection procedures

-- SQL Server: Run scripts in order  
:r m250730a.sql  -- Create tables
:r m250730b.sql  -- Create indexes
:r m250730c.sql  -- Create lock procedures
:r m250730d.sql  -- Create conflict detection procedures
:r m250730e.sql  -- Create additional procedures
```

### 2. Scheduled Jobs

#### Oracle - Lock Cleanup Job
```sql
BEGIN
  DBMS_SCHEDULER.CREATE_JOB(
    job_name => 'CLEANUP_EXPIRED_NC_LOCKS_JOB',
    job_type => 'PLSQL_BLOCK', 
    job_action => 'DECLARE v_count NUMBER; BEGIN CLEANUP_EXPIRED_NC_LOCKS(v_count); END;',
    start_date => SYSTIMESTAMP,
    repeat_interval => 'FREQ=MINUTELY; INTERVAL=5',
    enabled => TRUE
  );
END;
```

#### SQL Server - Lock Cleanup Job
```sql
EXEC sp_add_job @job_name = 'Cleanup Expired NC Locks';
EXEC sp_add_jobstep 
    @job_name = 'Cleanup Expired NC Locks',
    @step_name = 'Run Cleanup',
    @command = 'DECLARE @count INT; EXEC CLEANUP_EXPIRED_NC_LOCKS @count OUTPUT;';
EXEC sp_add_schedule 
    @schedule_name = 'Every 5 Minutes',
    @freq_type = 4,
    @freq_interval = 1, 
    @freq_subday_type = 4,
    @freq_subday_interval = 5;
```

### 3. Performance Monitoring

#### Key Metrics to Monitor
```sql
-- Lock contention rate
SELECT 
    (SELECT COUNT(*) FROM NC_LOCK_HISTORY WHERE ACTION_TYPE = 'CONFLICT' AND ACTION_TIMESTAMP > SYSDATE - 1) /
    (SELECT COUNT(*) FROM NC_LOCK_HISTORY WHERE ACTION_TYPE = 'ACQUIRE' AND ACTION_TIMESTAMP > SYSDATE - 1) * 100 
    as conflict_rate_percent
FROM DUAL;

-- Average lock duration
SELECT AVG(LOCK_DURATION_MS) / 1000 as avg_lock_seconds
FROM NC_LOCK_HISTORY 
WHERE ACTION_TYPE = 'RELEASE' AND ACTION_TIMESTAMP > SYSDATE - 1;

-- Most locked records
SELECT NCSN, COUNT(*) as lock_count
FROM NC_LOCK_HISTORY
WHERE ACTION_TIMESTAMP > SYSDATE - 7
GROUP BY NCSN
ORDER BY COUNT(*) DESC;
```

## Error Handling and Troubleshooting

### Common Issues

#### 1. Orphaned Locks
**Symptom:** Users report "Record locked" but no one is editing
**Solution:** Check for expired locks and run cleanup manually
```sql
-- Check for potentially orphaned locks
SELECT * FROM NC_RECORD_LOCKS 
WHERE LOCK_STATUS = 'ACTIVE' 
AND EXPIRY_TIME < CURRENT_TIMESTAMP - INTERVAL '1' HOUR;

-- Manual cleanup
DECLARE v_count NUMBER; 
BEGIN 
  CLEANUP_EXPIRED_NC_LOCKS(v_count); 
  DBMS_OUTPUT.PUT_LINE('Cleaned: ' || v_count);
END;
```

#### 2. Version Conflicts  
**Symptom:** Users get "Record modified by another user" errors frequently
**Solution:** 
- Check if multiple sessions from same user
- Verify session management is working correctly
- Consider shortening lock timeout

#### 3. Performance Issues
**Symptom:** Lock operations are slow
**Solution:**
- Verify indexes are created and being used
- Check for table/index fragmentation  
- Monitor wait events for database locks

### Maintenance Tasks

#### Weekly
- Review lock contention statistics
- Check for patterns in conflict history
- Verify cleanup job is running successfully

#### Monthly  
- Archive old lock history data (>90 days)
- Review and optimize index usage
- Update timeout settings based on usage patterns

## Testing and Validation

### Unit Tests
Run the provided TEST_LOCK_SYSTEM.sql script to validate:
- Basic lock acquisition and release
- Version conflict detection
- Lock timeout and cleanup
- Performance under load

### Integration Tests
- Test with actual NC record workflows
- Verify WebSocket notifications work
- Test session cleanup on browser close
- Validate Redis pub/sub message distribution

### Load Testing
- Simulate multiple concurrent users
- Test with varying lock timeout values
- Measure performance impact on NC operations

## Security Considerations

### Access Control
- Lock procedures require appropriate database permissions
- Validate user authorization before lock operations
- Log all lock attempts for audit trail

### Session Security
- Use secure session ID generation
- Validate session ownership before lock operations
- Implement session timeout aligned with lock timeout

### Data Protection
- Record checksums prevent unauthorized modifications
- Audit trail provides complete operation history
- Version history enables change tracking and rollback

## Future Enhancements

### Planned Features
1. **Lock Escalation**: Automatic upgrade from READ to WRITE locks
2. **Distributed Locking**: Support for multi-database clusters  
3. **Smart Conflict Resolution**: AI-powered merge suggestions
4. **Advanced Analytics**: Lock usage patterns and optimization recommendations

### Integration Points
1. **Workflow Engine**: Lock coordination with approval processes
2. **Mobile Apps**: Optimized locking for mobile clients
3. **API Gateway**: Centralized lock management across services
4. **Notification System**: Advanced user alerting and collaboration features