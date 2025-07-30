# NC Locks Database Schema Enhancement

## Overview

This database schema enhancement implements distributed record locking for the NC (Non-Conformance) system to prevent concurrent user overwrites. The solution addresses the issue where multiple users editing the same NC record simultaneously can overwrite each other's changes.

## Problem Statement

**Original Issue:** Multiple users can be viewing and updating the same NC at the same time, leading to data loss when one user's changes overwrite another's.

**Scenario Example:**
1. User 1 opens an NC and enters Identification info, saves to advance to Discrepancy
2. User 2 opens the same NC to the Discrepancy phase and enters Discrepancy info
3. User 1 exits their screen and saves, completely wiping out User 2's changes

## Solution Architecture

The enhancement implements a distributed locking mechanism with the following components:

### 1. NC_LOCKS Table
Central table for tracking record locks across multiple WebSocket servers.

**Fields:**
- `LOCK_ID`: Unique identifier for the lock record
- `NC_ID`: Foreign key to NONCONFORM.NCSN (the locked NC record)
- `USER_ID`: User who holds the lock
- `SESSION_ID`: Specific user session identifier
- `LOCK_TIMESTAMP`: When the lock was initially acquired
- `LAST_ACTIVITY`: Last activity timestamp for timeout detection
- `LOCK_TYPE`: Type of lock (EDIT, VIEW, EXCLUSIVE)

### 2. Lock Types
- **EDIT**: Exclusive write lock (most common)
- **VIEW**: Read-only lock (allows multiple viewers)
- **EXCLUSIVE**: Full exclusive lock (blocks all access)

### 3. Stored Procedures
Atomic operations for lock management:
- `ACQUIRE_NC_LOCK`: Safely acquire a lock on an NC record
- `RELEASE_NC_LOCK`: Release a lock when user is done
- `CHECK_NC_LOCK`: Query current lock status
- `CLEANUP_EXPIRED_LOCKS`: Remove stale locks (timeout cleanup)
- `RELEASE_SESSION_LOCKS`: Clean up all locks for a user session

### 4. Database Triggers
Automatic maintenance and data integrity:
- Cleanup locks when NC records are deleted
- Update activity timestamps when NC records are modified
- Validate lock data integrity
- Audit trail for lock operations

### 5. Performance Optimization
Comprehensive indexing strategy:
- Primary lookup by NC_ID
- User and session-based queries
- Timeout cleanup operations
- Administrative and reporting queries

## File Structure

```
database/lock-enhancement/
├── oracle/
│   ├── 01_create_nc_locks_table.sql     # Table creation
│   ├── 02_create_nc_locks_indexes.sql   # Performance indexes
│   ├── 03_create_lock_procedures.sql    # Stored procedures
│   ├── 04_create_lock_triggers.sql      # Triggers and automation
│   ├── o250730a.sql                     # Migration script (tables)
│   └── o250730b.sql                     # Migration script (indexes)
├── sqlserver/
│   ├── 01_create_nc_locks_table.sql     # Table creation
│   ├── 02_create_nc_locks_indexes.sql   # Performance indexes
│   ├── 03_create_lock_procedures.sql    # Stored procedures
│   ├── 04_create_lock_triggers.sql      # Triggers and automation
│   ├── m250730a.sql                     # Migration script (tables)
│   └── m250730b.sql                     # Migration script (indexes)
├── validation/
│   └── nc_workflow_validation.sql       # Compatibility tests
├── performance/
│   └── concurrent_lock_test.sql         # Performance testing
└── README.md                            # This documentation
```

## Installation Instructions

### Oracle Database

1. **Deploy Migration Scripts:**
   ```sql
   -- Add to database/Update/oracle/driver_script.sql
   @o250730a.sql
   @o250730b.sql
   ```

2. **Manual Installation (if needed):**
   ```sql
   @01_create_nc_locks_table.sql
   @02_create_nc_locks_indexes.sql
   @03_create_lock_procedures.sql
   @04_create_lock_triggers.sql
   ```

3. **Validation:**
   ```sql
   @validation/nc_workflow_validation.sql
   ```

### SQL Server Database

1. **Deploy Migration Scripts:**
   ```sql
   -- Add to database/Update/sqlserver/driver_script.sql (if exists)
   -- Or run manually:
   m250730a.sql
   m250730b.sql
   ```

2. **Manual Installation (if needed):**
   ```sql
   01_create_nc_locks_table.sql
   02_create_nc_locks_indexes.sql
   03_create_lock_procedures.sql
   04_create_lock_triggers.sql
   ```

## Usage Examples

### Acquiring a Lock
```sql
DECLARE
    v_result NUMBER;
    v_existing_user VARCHAR2(50);
BEGIN
    ACQUIRE_NC_LOCK(
        p_nc_id => 12345,
        p_user_id => 'JOHN.DOE',
        p_session_id => 'WEB_SESSION_ABC123',
        p_lock_type => 'EDIT',
        p_result => v_result,
        p_existing_user => v_existing_user
    );
    
    CASE v_result
        WHEN 0 THEN DBMS_OUTPUT.PUT_LINE('Lock acquired successfully');
        WHEN 1 THEN DBMS_OUTPUT.PUT_LINE('Already locked by: ' || v_existing_user);
        WHEN 2 THEN DBMS_OUTPUT.PUT_LINE('Error acquiring lock');
    END CASE;
END;
```

### Checking Lock Status
```sql
DECLARE
    v_is_locked NUMBER;
    v_lock_user VARCHAR2(50);
    v_lock_session VARCHAR2(100);
    v_lock_type VARCHAR2(20);
    v_lock_time DATE;
    v_last_activity DATE;
BEGIN
    CHECK_NC_LOCK(
        p_nc_id => 12345,
        p_is_locked => v_is_locked,
        p_lock_user => v_lock_user,
        p_lock_session => v_lock_session,
        p_lock_type => v_lock_type,
        p_lock_time => v_lock_time,
        p_last_activity => v_last_activity
    );
    
    IF v_is_locked = 1 THEN
        DBMS_OUTPUT.PUT_LINE('NC is locked by: ' || v_lock_user);
    ELSE
        DBMS_OUTPUT.PUT_LINE('NC is available');
    END IF;
END;
```

### Releasing a Lock
```sql
DECLARE
    v_result NUMBER;
BEGIN
    RELEASE_NC_LOCK(
        p_nc_id => 12345,
        p_user_id => 'JOHN.DOE',
        p_session_id => 'WEB_SESSION_ABC123',
        p_result => v_result
    );
    
    CASE v_result
        WHEN 0 THEN DBMS_OUTPUT.PUT_LINE('Lock released successfully');
        WHEN 1 THEN DBMS_OUTPUT.PUT_LINE('Lock not found or not owner');
        WHEN 2 THEN DBMS_OUTPUT.PUT_LINE('Error releasing lock');
    END CASE;
END;
```

## Monitoring and Maintenance

### Lock Status View
Query current lock status:
```sql
SELECT * FROM V_NC_LOCKS_STATUS 
WHERE LOCK_STATUS IN ('ACTIVE', 'WARNING', 'EXPIRED')
ORDER BY LAST_ACTIVITY DESC;
```

### Audit Trail
Review lock operations:
```sql
SELECT * FROM NC_LOCKS_AUDIT 
WHERE OPERATION_TIME >= SYSDATE - 1  -- Last 24 hours
ORDER BY OPERATION_TIME DESC;
```

### Manual Cleanup
Clean up expired locks:
```sql
DECLARE
    v_cleaned NUMBER;
BEGIN
    CLEANUP_EXPIRED_LOCKS(30, v_cleaned);  -- 30 minute timeout
    DBMS_OUTPUT.PUT_LINE('Cleaned up ' || v_cleaned || ' expired locks');
END;
```

## Performance Considerations

### Automatic Cleanup
- **Oracle**: Scheduled job runs every 15 minutes to clean expired locks (30-minute timeout)
- **SQL Server**: SQL Server Agent job can be configured for automatic cleanup

### Index Strategy
Optimized for common query patterns:
- Fast NC lookup by ID
- User/session-based queries
- Timeout cleanup operations
- Administrative reporting

### Concurrency Testing
Run performance tests to validate system behavior:
```sql
@performance/concurrent_lock_test.sql
```

## Integration with WebSocket Architecture

This database layer supports the proposed Redis Pub/Sub architecture:

```
Client Devices → Load Balancer → WebSocket Servers → Redis Pub/Sub → Database
```

Each WebSocket server can:
1. Acquire/release locks via stored procedures
2. Publish lock events to Redis
3. Subscribe to lock events from other servers
4. Maintain distributed lock state consistency

## Security Considerations

1. **User Authentication**: Lock operations require valid user identification
2. **Session Management**: Locks are tied to specific user sessions
3. **Access Control**: Only lock owners can release their locks
4. **Audit Trail**: All lock operations are logged for security review

## Troubleshooting

### Common Issues

1. **Orphaned Locks**: Use `CLEANUP_EXPIRED_LOCKS` or check for inactive sessions
2. **Lock Contention**: Monitor `V_NC_LOCKS_STATUS` for high contention areas
3. **Performance**: Review index usage and query execution plans
4. **Data Integrity**: Validate with `nc_workflow_validation.sql`

### Diagnostic Queries

Check for long-running locks:
```sql
SELECT * FROM V_NC_LOCKS_STATUS 
WHERE MINUTES_SINCE_ACTIVITY > 60;
```

Find most contested NC records:
```sql
SELECT NC_ID, COUNT(*) as lock_attempts
FROM NC_LOCKS_AUDIT 
WHERE OPERATION_TIME >= SYSDATE - 1
GROUP BY NC_ID 
ORDER BY lock_attempts DESC;
```

## Version History

- **v1.0 (2025-07-30)**: Initial implementation
  - NC_LOCKS table and indexes
  - Stored procedures for lock management
  - Triggers for automatic maintenance
  - Audit trail and monitoring views
  - Performance testing framework
  - Oracle and SQL Server support

## Support

For issues or questions related to this database enhancement:
1. Review the validation script output
2. Check the audit trail for lock operation history
3. Run performance tests to identify bottlenecks
4. Consult the monitoring views for current system status

This enhancement provides a robust foundation for preventing concurrent user overwrites in the NC system while maintaining high performance and reliability.