# Distributed Record Locking System Documentation

## Overview

This document describes the distributed record locking system implemented to solve concurrent NC editing conflicts in the TIP Quality system. The solution prevents the scenario where multiple users editing the same NC record can overwrite each other's changes.

## Problem Statement

**Original Issue (Ticket 2224393):**
- User 1 opens an NC and enters Identification info, saves to advance to Discrepancy
- User 2 opens the same NC in Discrepancy phase and starts entering data, then saves
- User 1 exits their screen and saves, completely wiping out User 2's updates
- This also occurs when one user has multiple TIP screens open with the same NC

## Solution Architecture

### Core Components

1. **LOCK_RECORDS Table**: Central table storing all record locks
2. **Stored Procedures**: Atomic operations for lock management
3. **Database Triggers**: Automatic cleanup and maintenance
4. **Views**: Monitoring and troubleshooting support
5. **Scheduled Jobs**: Regular cleanup of expired locks

### Database Schema

#### LOCK_RECORDS Table Structure

| Column | Type | Description |
|--------|------|-------------|
| LOCK_ID | NUMBER(10) / NUMERIC(10,0) | Unique identifier for the lock |
| RECORD_ID | VARCHAR2(50) / NVARCHAR(50) | ID of locked record (e.g., NCSN) |
| RECORD_TYPE | VARCHAR2(10) / NVARCHAR(10) | Type of record (NC, CA, GT, etc.) |
| USER_ID | VARCHAR2(50) / NVARCHAR(50) | User who owns the lock |
| SESSION_ID | VARCHAR2(100) / NVARCHAR(100) | Session identifier |
| LOCK_TIMESTAMP | DATE / DATETIME | When lock was acquired |
| LOCK_TYPE | VARCHAR2(10) / NVARCHAR(10) | Type of lock (EDIT, VIEW, EXCLUSIVE) |
| EXPIRY_TIME | DATE / DATETIME | When lock expires |
| HOST_NAME | VARCHAR2(100) / NVARCHAR(100) | Server hostname |
| CLIENT_IP | VARCHAR2(45) / NVARCHAR(45) | Client IP address |
| BROWSER_INFO | VARCHAR2(500) / NVARCHAR(500) | Browser information |
| CREATED_DATE | DATE / DATETIME | Record creation timestamp |
| MODIFIED_DATE | DATE / DATETIME | Last modification timestamp |
| WHO_MODIFIED | VARCHAR2(50) / NVARCHAR(50) | User who last modified |

#### Indexes

1. **IDX_LOCK_RECORDS_UNIQUE**: Unique index on (RECORD_ID, RECORD_TYPE)
2. **IDX_LOCK_RECORDS_USER**: Index on USER_ID for user-based queries
3. **IDX_LOCK_RECORDS_SESSION**: Index on SESSION_ID for session-based queries
4. **IDX_LOCK_RECORDS_EXPIRY**: Index on EXPIRY_TIME for cleanup operations
5. **IDX_LOCK_RECORDS_TYPE_TIME**: Composite index on (LOCK_TYPE, LOCK_TIMESTAMP)

## API Reference

### Stored Procedures

#### ACQUIRE_RECORD_LOCK
Acquires a lock on a specific record.

**Parameters:**
- `p_record_id`: ID of the record to lock
- `p_record_type`: Type of record (e.g., 'NC')
- `p_user_id`: User requesting the lock
- `p_session_id`: Session identifier
- `p_lock_type`: Type of lock (default: 'EDIT')
- `p_timeout_minutes`: Lock timeout in minutes (default: 30)
- `p_host_name`: Server hostname (optional)
- `p_client_ip`: Client IP address (optional)
- `p_browser_info`: Browser information (optional)

**Output Parameters:**
- `p_result`: 1 = success, 0 = failure
- `p_message`: Status message
- `p_lock_owner`: Current lock owner

**Usage Example:**
```sql
DECLARE
  v_result NUMBER;
  v_message VARCHAR2(500);
  v_owner VARCHAR2(50);
BEGIN
  ACQUIRE_RECORD_LOCK(
    p_record_id => '12345',
    p_record_type => 'NC',
    p_user_id => 'jsmith',
    p_session_id => 'ABC123DEF456',
    p_result => v_result,
    p_message => v_message,
    p_lock_owner => v_owner
  );
  
  IF v_result = 1 THEN
    DBMS_OUTPUT.PUT_LINE('Lock acquired: ' || v_message);
  ELSE
    DBMS_OUTPUT.PUT_LINE('Lock failed: ' || v_message);
  END IF;
END;
```

#### RELEASE_RECORD_LOCK
Releases a lock on a specific record.

**Parameters:**
- `p_record_id`: ID of the record to unlock
- `p_record_type`: Type of record
- `p_user_id`: User releasing the lock
- `p_session_id`: Session identifier

**Output Parameters:**
- `p_result`: 1 = success, 0 = failure
- `p_message`: Status message

#### CHECK_RECORD_LOCK
Checks the lock status of a record.

**Parameters:**
- `p_record_id`: ID of the record to check
- `p_record_type`: Type of record
- `p_requesting_user`: User making the request (optional)
- `p_requesting_session`: Session making the request (optional)

**Output Parameters:**
- `p_is_locked`: 1 = locked, 0 = not locked
- `p_lock_owner`: Current lock owner
- `p_lock_timestamp`: When lock was acquired
- `p_expiry_time`: When lock expires
- `p_lock_type`: Type of lock
- `p_can_edit`: 1 = can edit, 0 = cannot edit

#### CLEANUP_EXPIRED_LOCKS
Removes all expired locks from the system.

**Output Parameters:**
- `p_records_cleaned`: Number of locks removed

#### FORCE_RELEASE_USER_LOCKS
Force releases all locks for a specific user or session.

**Parameters:**
- `p_user_id`: User ID (optional)
- `p_session_id`: Session ID (optional)

**Output Parameters:**
- `p_records_released`: Number of locks released

### Views

#### V_CURRENT_LOCKS
Shows all current locks with user information and status.

**Columns:**
- LOCK_ID, RECORD_ID, RECORD_TYPE, USER_ID, USER_NAME, USER_EMAIL
- SESSION_ID, LOCK_TIMESTAMP, LOCK_TYPE, EXPIRY_TIME, LOCK_STATUS
- HOST_NAME, CLIENT_IP, MINUTES_REMAINING

#### V_LOCK_CONFLICTS
Shows potential lock conflicts and issues.

**Columns:**
- NCSN, NCNUMBER, NC_STATUS, CURRENT_OWNER, LOCK_OWNER
- LOCK_TIMESTAMP, EXPIRY_TIME, LOCK_TYPE, CONFLICT_TYPE

## Implementation Flow

### Lock Acquisition Flow
1. Client requests lock through ACQUIRE_RECORD_LOCK procedure
2. System cleans up expired locks
3. Check if record is already locked
4. If locked by same user/session, extend the lock
5. If locked by different user, return failure with lock owner info
6. If not locked, create new lock record
7. Return success/failure status

### Lock Release Flow
1. Client requests lock release through RELEASE_RECORD_LOCK procedure
2. Verify lock ownership
3. Remove lock record if owned by requesting user/session
4. Return success/failure status

### Automatic Cleanup
1. **Triggers**: Clean up expired locks during NC operations (every 10th operation)
2. **Scheduled Jobs**: Regular cleanup every 15 minutes
3. **Status Changes**: Automatically release locks when NC is closed

## Integration Points

### NC System Integration
- Triggers on NONCONFORM table for automatic cleanup
- Automatic lock release when NC status changes to 'CLS'
- Integration with existing user authentication (AC_IDS table)

### WebSocket Server Integration
The system is designed to work with the proposed Redis Pub/Sub architecture:
- Lock acquisitions/releases can publish events to Redis channels
- Multiple WebSocket servers can subscribe to lock events
- Real-time notification of lock status changes

## Lock Types

### EDIT
- Exclusive write access to the record
- Prevents other users from editing
- Default lock type for NC editing

### VIEW
- Read-only access tracking
- Multiple VIEW locks can coexist
- Useful for reporting and monitoring

### EXCLUSIVE
- Complete exclusive access
- Blocks both read and write operations
- Used for critical operations like deletion

## Timeout and Expiry

### Default Timeout
- 30 minutes for EDIT locks
- Configurable per lock acquisition

### Expiry Handling
- Locks automatically expire after timeout period
- Expired locks are cleaned up by background processes
- Client applications should periodically refresh active locks

### Lock Extension
- Calling ACQUIRE_RECORD_LOCK with same user/session extends existing lock
- Recommended to extend locks every 15 minutes for active sessions

## Monitoring and Troubleshooting

### Current Lock Status
```sql
SELECT * FROM V_CURRENT_LOCKS WHERE LOCK_STATUS = 'ACTIVE';
```

### Lock Conflicts
```sql
SELECT * FROM V_LOCK_CONFLICTS;
```

### User Lock History
```sql
SELECT * FROM LOCK_RECORDS WHERE USER_ID = 'username' ORDER BY LOCK_TIMESTAMP DESC;
```

### Cleanup Statistics
```sql
SELECT * FROM G_AUDIT_HOURLY_CNT WHERE AUDIT_TYPE LIKE 'LOCK_%' ORDER BY AUDIT_DATE DESC;
```

## Performance Considerations

### Index Usage
- Unique constraint prevents duplicate locks
- Indexes optimized for common query patterns
- Minimal impact on existing NC operations

### Cleanup Strategy
- Distributed cleanup through triggers and scheduled jobs
- Cleanup frequency balanced to avoid performance impact
- Audit logging for monitoring cleanup effectiveness

### Scalability
- System designed for high-concurrency environments
- Lock acquisition operations are atomic
- Minimal locking contention through proper indexing

## Security Considerations

### Access Control
- Locks tied to authenticated user sessions
- Session validation prevents unauthorized lock manipulation
- Audit trail for all lock operations

### Data Integrity
- Atomic lock operations prevent race conditions
- Referential integrity with existing user tables
- Rollback capabilities for safe deployment

## Deployment Guide

### Installation Steps (Oracle)
1. Run `o20250731a_create_lock_records_table.sql`
2. Run `o20250731b_create_lock_procedures.sql`
3. Run `o20250731c_create_lock_triggers.sql`

### Installation Steps (SQL Server)
1. Run `m20250731a_create_lock_records_table.sql`
2. Run `m20250731b_create_lock_procedures.sql`
3. Run `m20250731c_create_lock_triggers.sql`

### Rollback (if needed)
- Oracle: Run `rollback_lock_system_oracle.sql`
- SQL Server: Run `rollback_lock_system_sqlserver.sql`

### Verification
```sql
-- Check table exists
SELECT COUNT(*) FROM LOCK_RECORDS;

-- Check procedures exist
SELECT OBJECT_NAME FROM USER_OBJECTS WHERE OBJECT_TYPE = 'PROCEDURE' AND OBJECT_NAME LIKE '%LOCK%';

-- Test lock acquisition
EXEC ACQUIRE_RECORD_LOCK('TEST123', 'NC', 'testuser', 'testsession', 'EDIT', 30, NULL, NULL, NULL, @result OUTPUT, @message OUTPUT, @owner OUTPUT;
```

## Future Enhancements

### Planned Features
1. **Lock Escalation**: Automatic upgrade from VIEW to EDIT locks
2. **Batch Operations**: Lock multiple records in single operation
3. **Lock Inheritance**: Child record locks when parent is locked
4. **Web API**: REST endpoints for web application integration
5. **Real-time Notifications**: WebSocket integration for immediate lock notifications

### Configuration Options
1. **Timeout Policies**: Configurable timeouts by record type
2. **User Permissions**: Role-based lock acquisition rights
3. **Cleanup Frequency**: Adjustable cleanup intervals
4. **Audit Levels**: Configurable audit logging detail

## Support and Maintenance

### Regular Maintenance
- Monitor V_CURRENT_LOCKS for stuck locks
- Review cleanup job performance
- Analyze lock conflict patterns
- Update timeout policies based on usage patterns

### Troubleshooting Common Issues
1. **Locks Not Released**: Check for application crashes, network issues
2. **Performance Issues**: Review index usage, cleanup frequency
3. **Conflict Resolution**: Use FORCE_RELEASE_USER_LOCKS for stuck locks
4. **High Lock Contention**: Analyze access patterns, consider timeout adjustments

### Contact Information
For technical support and questions about the distributed record locking system:
- System Documentation: This file
- Implementation Agent: Agent 1 - Database Schema Foundation Agent
- Issue Tracking: Ticket 2224393