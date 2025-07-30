# NC_LOCKS Performance Indexing Strategy

## Overview
This document outlines the comprehensive indexing strategy for the NC_LOCKS table to optimize performance for high-concurrency record locking scenarios.

## Table Structure
The NC_LOCKS table supports the following primary access patterns:
- Lock acquisition by NC_ID
- Lock verification by user/session
- Cleanup of expired locks
- Heartbeat updates
- Lock release operations

## Indexing Strategy

### Primary Indexes

#### 1. Primary Key Index
```sql
-- Oracle & SQL Server
CONSTRAINT PK_NC_LOCKS PRIMARY KEY (LOCK_ID)
```
**Purpose**: Unique identification and fast access by LOCK_ID
**Usage**: Direct lock operations, updates, deletes by lock ID

#### 2. Unique Constraint Index
```sql
-- Oracle & SQL Server  
CONSTRAINT UK_NC_LOCKS_NC_USER UNIQUE (NC_ID, USER_ID)
```
**Purpose**: Prevent multiple locks by same user on same NC
**Usage**: Lock acquisition validation, duplicate prevention

### Performance Indexes

#### 3. NC_ID Index
```sql
CREATE INDEX IDX_NC_LOCKS_NC_ID ON NC_LOCKS(NC_ID);
```
**Purpose**: Fast lookup of all locks for a specific NC
**Usage**: 
- Lock acquisition checks
- NC lock status queries
- Conflict detection

#### 4. USER_ID Index  
```sql
CREATE INDEX IDX_NC_LOCKS_USER_ID ON NC_LOCKS(USER_ID);
```
**Purpose**: Fast lookup of all locks by user
**Usage**:
- User session management
- User lock summary queries
- Admin lock monitoring

#### 5. SESSION_ID Index
```sql
CREATE INDEX IDX_NC_LOCKS_SESSION_ID ON NC_LOCKS(SESSION_ID);
```
**Purpose**: Fast lookup of locks by session
**Usage**:
- Session cleanup on disconnect
- Session-specific lock queries
- WebSocket server coordination

#### 6. EXPIRES_AT Index
```sql
CREATE INDEX IDX_NC_LOCKS_EXPIRES_AT ON NC_LOCKS(EXPIRES_AT);
```
**Purpose**: Efficient expired lock cleanup
**Usage**:
- Automated cleanup procedures
- Lock expiration checks
- Maintenance operations

#### 7. STATUS Index
```sql
CREATE INDEX IDX_NC_LOCKS_STATUS ON NC_LOCKS(STATUS);
```
**Purpose**: Fast filtering by lock status
**Usage**:
- Active lock queries
- Status-based reporting
- Cleanup operations

#### 8. LOCK_TIMESTAMP Index
```sql
CREATE INDEX IDX_NC_LOCKS_TIMESTAMP ON NC_LOCKS(LOCK_TIMESTAMP);
```
**Purpose**: Temporal queries and ordering
**Usage**:
- Lock age analysis
- Chronological reporting
- Audit trails

#### 9. LAST_HEARTBEAT Index
```sql
CREATE INDEX IDX_NC_LOCKS_HEARTBEAT ON NC_LOCKS(LAST_HEARTBEAT);
```
**Purpose**: Identify stale locks by heartbeat
**Usage**:
- Stale lock detection
- Heartbeat-based cleanup
- Session monitoring

### Composite Indexes

#### 10. NC_ID + STATUS Composite Index
```sql
CREATE INDEX IDX_NC_LOCKS_NC_STATUS ON NC_LOCKS(NC_ID, STATUS);
```
**Purpose**: Optimized queries for active locks on specific NCs
**Usage**:
- Lock acquisition validation
- Active lock queries per NC
- Most frequently used query pattern

#### 11. USER_ID + STATUS Composite Index  
```sql
CREATE INDEX IDX_NC_LOCKS_USER_STATUS ON NC_LOCKS(USER_ID, STATUS);
```
**Purpose**: Optimized queries for active locks by user
**Usage**:
- User lock dashboard
- Active lock counts per user
- User session management

## Query Optimization Patterns

### High-Frequency Queries

#### 1. Lock Acquisition Check
```sql
-- Most critical query - uses IDX_NC_LOCKS_NC_STATUS
SELECT COUNT(*), MAX(USER_ID), MAX(SESSION_ID)
FROM NC_LOCKS 
WHERE NC_ID = ? AND STATUS = 'ACTIVE' AND EXPIRES_AT > SYSDATE;
```

#### 2. Lock Cleanup Query
```sql  
-- Uses IDX_NC_LOCKS_EXPIRES_AT
UPDATE NC_LOCKS 
SET STATUS = 'EXPIRED'
WHERE STATUS = 'ACTIVE' AND EXPIRES_AT < SYSDATE;
```

#### 3. User Lock Summary
```sql
-- Uses IDX_NC_LOCKS_USER_STATUS
SELECT COUNT(*) 
FROM NC_LOCKS 
WHERE USER_ID = ? AND STATUS = 'ACTIVE';
```

### Medium-Frequency Queries

#### 4. Session Cleanup
```sql
-- Uses IDX_NC_LOCKS_SESSION_ID
UPDATE NC_LOCKS 
SET STATUS = 'EXPIRED'
WHERE SESSION_ID = ? AND STATUS = 'ACTIVE';
```

#### 5. Heartbeat Update
```sql
-- Uses PK_NC_LOCKS
UPDATE NC_LOCKS 
SET LAST_HEARTBEAT = SYSDATE
WHERE LOCK_ID = ? AND STATUS = 'ACTIVE';
```

## Performance Monitoring

### Key Metrics to Monitor

1. **Lock Acquisition Time**
   - Target: < 50ms for 95th percentile
   - Monitor: Average execution time of SP_ACQUIRE_NC_LOCK

2. **Lock Cleanup Efficiency**  
   - Target: < 1 second for cleanup procedure
   - Monitor: SP_CLEANUP_EXPIRED_LOCKS execution time

3. **Index Usage Statistics**
   - Monitor: Index scan vs index seek ratios
   - Target: > 90% index seeks for primary queries

4. **Lock Contention**
   - Monitor: Failed lock acquisitions due to conflicts
   - Target: < 5% conflict rate under normal load

### Database-Specific Monitoring

#### Oracle Monitoring
```sql
-- Index usage statistics
SELECT * FROM V$SQL_PLAN 
WHERE OBJECT_NAME = 'NC_LOCKS' 
AND OPERATION LIKE '%INDEX%';

-- Lock wait events
SELECT * FROM V$SESSION_WAIT 
WHERE EVENT LIKE '%NC_LOCKS%';
```

#### SQL Server Monitoring  
```sql
-- Index usage statistics
SELECT * FROM sys.dm_db_index_usage_stats 
WHERE OBJECT_ID = OBJECT_ID('NC_LOCKS');

-- Query execution plans
SELECT * FROM sys.dm_exec_query_stats qs
CROSS APPLY sys.dm_exec_sql_text(qs.sql_handle) st
WHERE st.text LIKE '%NC_LOCKS%';
```

## Maintenance Recommendations

### Regular Maintenance Tasks

1. **Index Defragmentation** (Weekly)
   - Rebuild indexes with fragmentation > 30%
   - Reorganize indexes with fragmentation 10-30%

2. **Statistics Updates** (Daily)
   - Update table and index statistics
   - Especially important for EXPIRES_AT and STATUS columns

3. **Lock History Cleanup** (Daily)
   - Remove locks older than 7 days with status = 'EXPIRED' or 'RELEASED'
   - Prevents table bloat and maintains performance

### Scaling Considerations

#### Horizontal Scaling
- Consider partitioning by NC_ID ranges for very large datasets (> 1M locks)
- Implement table partitioning by date for historical data

#### Vertical Scaling  
- Monitor memory allocation for index buffering
- Ensure adequate buffer pool size for index caching

## Troubleshooting Common Issues

### Issue 1: Slow Lock Acquisition
**Symptoms**: SP_ACQUIRE_NC_LOCK takes > 1 second
**Diagnosis**: Check IDX_NC_LOCKS_NC_STATUS index usage
**Resolution**: Rebuild fragmented indexes, update statistics

### Issue 2: Cleanup Procedure Timeout
**Symptoms**: SP_CLEANUP_EXPIRED_LOCKS fails or times out
**Resolution**: 
- Check IDX_NC_LOCKS_EXPIRES_AT index
- Consider batched cleanup approach for large datasets

### Issue 3: High Lock Contention
**Symptoms**: Many failed lock acquisitions
**Diagnosis**: Analyze lock duration and usage patterns
**Resolution**: 
- Reduce lock timeout durations
- Implement lock queuing if needed
- Optimize application lock usage patterns

## Implementation Notes

1. **Index Creation Order**: Create in order of importance to minimize downtime
2. **Statistics**: Ensure auto-update statistics is enabled
3. **Monitoring**: Implement alerts for index fragmentation > 30%
4. **Backup**: Ensure indexes are included in backup strategy

This indexing strategy provides optimal performance for the NC record locking system while maintaining data integrity and supporting high-concurrency scenarios.