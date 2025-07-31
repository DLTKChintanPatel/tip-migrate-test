# Database Schema Design for Record-Level Locking and Version Control

## Overview
This document describes the database schema design for implementing record-level locking and version control for NC (Non-Conformance) records to prevent data overwrites when multiple users access the same records simultaneously.

## Problem Statement
Multiple users accessing the same NC record simultaneously can result in data loss when one user's changes overwrite another's. This occurs when:
1. User 1 opens NC, makes changes, keeps it open
2. User 2 opens same NC, makes different changes, saves
3. User 1 then saves, overwriting User 2's changes

## Solution Architecture

### Core Tables

#### 1. NC_RECORD_LOCKS
Manages active locks on NC records
- Primary key: LOCK_ID (sequence-generated)
- Natural key: NCSN (NC Serial Number)
- Tracks lock ownership, timestamps, and session info

#### 2. NC_RECORD_VERSIONS  
Tracks version history and enables optimistic locking
- Primary key: VERSION_ID (sequence-generated) 
- Foreign key: NCSN (references NC record)
- Stores version numbers, modification timestamps, checksums

#### 3. NC_LOCK_HISTORY
Audit trail of all locking operations
- Tracks lock acquisitions, releases, and conflicts
- Enables forensic analysis and system monitoring

### Locking Strategy: Hybrid Approach

#### Optimistic Locking (Primary)
- Version-based conflict detection
- Allows concurrent reads, prevents conflicting writes
- Lower overhead, better performance

#### Pessimistic Locking (Fallback)
- Active session locks for critical operations
- Automatic timeout and cleanup
- Prevents conflicts during active editing

### Lock Types
1. **READ_LOCK**: Multiple users can read, no writes allowed
2. **WRITE_LOCK**: Exclusive access for modifications
3. **EDIT_LOCK**: Soft lock indicating active editing session

### Key Features
1. **Automatic Lock Timeout**: Prevents orphaned locks
2. **Conflict Detection**: Version comparison before commits
3. **Session Tracking**: Links locks to user sessions
4. **Lock Escalation**: READ -> EDIT -> WRITE as needed
5. **Deadlock Prevention**: Ordered lock acquisition
6. **Performance Optimization**: Indexed for fast lookups

### Integration Points
- **WebSocket Integration**: Real-time notifications via Redis Pub/Sub
- **Session Management**: Tracks user sessions and cleanup
- **Audit Trail**: Complete history of lock operations
- **Conflict Resolution**: UI prompts for refresh/merge when conflicts detected

## Database Compatibility
- **Oracle**: Uses sequences, PL/SQL procedures, Oracle-specific types
- **SQL Server**: Uses IDENTITY, T-SQL procedures, SQL Server-specific types
- **Shared Logic**: Common business rules implemented in both platforms

## Performance Considerations
- Indexes on NCSN, SESSION_ID, LOCK_STATUS for fast lookups
- Automatic cleanup of expired locks via scheduled jobs
- Partitioning of history tables by date for large installations
- Connection pooling and transaction management

## Security
- Lock ownership validation prevents unauthorized operations
- Session-based security ensures users can only manage their locks
- Audit trail provides complete security monitoring