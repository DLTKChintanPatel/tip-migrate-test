# Record Lock Management System - Integration Guide

## Overview

This document provides guidance on integrating the Record Lock Management System with the existing TIP application to prevent users from overwriting each other's changes when multiple users edit the same records simultaneously.

## Architecture Components

### Backend Components
- **RecordLockDAO**: Database access layer for lock operations
- **RecordLockService**: Business logic for lock management
- **RedisLockService**: Distributed lock coordination using Redis
- **RecordLockController**: REST API endpoints
- **LockNotificationService**: Real-time notifications via Redis Pub/Sub
- **LockCleanupService**: Scheduled cleanup of expired locks

### Frontend Components
- **RecordLockService**: Angular service for client-side lock management
- **Automatic heartbeat**: Keeps locks alive while user is active
- **Lock validation**: Prevents saves when locks are invalid

### Database Tables
- **RECORD_LOCK**: Stores active record locks
- **LOCK_CONFLICT**: Tracks lock conflicts for analysis

## Integration Steps

### 1. Database Setup

Execute the database migration scripts:
- For Oracle: `database/Update/oracle/001_create_record_lock_tables.sql`
- For SQL Server: `database/Update/sqlserver/001_create_record_lock_tables.sql`

### 2. Redis Configuration

Configure Redis connection in your application properties:
```properties
redis.host=localhost
redis.port=6379
redis.database=0
redis.password=
redis.timeout=2000
```

### 3. Spring Configuration

Add the RedisConfig to your Spring configuration and ensure the lock management beans are scanned:
```java
@ComponentScan(basePackages = {
    "com.tiptech.tipqaservices.service",
    "com.tiptech.tipqadatamodel.dao"
})
```

### 4. Frontend Integration

#### A. Import the RecordLockService in your Angular modules
```typescript
import { RecordLockService } from './services/record-lock.service';
```

#### B. Implement lock management in your components
```typescript
export class NCEditComponent implements OnInit, OnDestroy {
  
  constructor(private lockService: RecordLockService) {}

  ngOnInit() {
    // Acquire lock when opening record for editing
    this.acquireLock();
  }

  ngOnDestroy() {
    // Release lock when leaving component
    this.releaseLock();
  }

  private acquireLock() {
    const lockRequest = {
      recordType: 'NC',
      recordId: this.ncId,
      lockType: 'WRITE',
      recordVersion: this.nc.version
    };

    this.lockService.acquireLock(lockRequest).subscribe(response => {
      if (response.lockAcquired) {
        this.hasLock = true;
        console.log('Lock acquired successfully');
      } else {
        this.handleLockConflict(response);
      }
    });
  }

  private handleLockConflict(response: LockResponse) {
    if (response.conflictReason === 'USER_CONFLICT') {
      const lockHolder = response.currentLockHolder;
      this.showConflictDialog(
        `This record is currently being edited by ${lockHolder.userDisplayName}. ` +
        `Lock expires in ${lockHolder.remainingTimeMinutes} minutes.`
      );
    } else if (response.conflictReason === 'MULTIPLE_SESSIONS') {
      this.showConflictDialog(
        'You have this record open in another browser tab or window. ' +
        'Please close other instances or wait for the lock to expire.'
      );
    }
  }

  private validateBeforeSave() {
    this.lockService.validateLockBeforeSave('NC', this.ncId, this.nc.version)
      .subscribe(validation => {
        if (validation.canSave) {
          this.performSave();
        } else {
          this.handleSaveConflict(validation);
        }
      });
  }

  private handleSaveConflict(validation: LockValidationResult) {
    if (validation.validationResult === 'VERSION_CONFLICT') {
      this.showRefreshDialog(
        'This record has been modified by another user. ' +
        'Please refresh to see the latest changes before saving.'
      );
    } else if (validation.validationResult === 'NO_LOCK') {
      this.showLockWarning(
        'Your editing session has expired. Please refresh the page and try again.'
      );
    }
  }
}
```

### 5. WebSocket Integration (Optional)

For real-time notifications, implement WebSocket support:

```typescript
// In your main app component or service
export class AppComponent implements OnInit {
  
  constructor(private lockNotificationService: LockNotificationService) {}

  ngOnInit() {
    // Register for lock notifications
    this.lockNotificationService.onLockEvent().subscribe(event => {
      this.handleLockEvent(event);
    });
  }

  private handleLockEvent(event: any) {
    if (event.type === 'LOCK_CONFLICT') {
      this.showNotification('Another user is trying to edit the same record');
    } else if (event.type === 'RECORD_MODIFIED') {
      this.showNotification('This record has been modified by another user');
    }
  }
}
```

## API Endpoints

### Lock Management
- `POST /api/lock/acquire` - Acquire a lock
- `POST /api/lock/release` - Release a lock
- `DELETE /api/lock/release/{lockId}` - Release specific lock
- `POST /api/lock/heartbeat` - Update lock activity
- `GET /api/lock/status` - Get lock status
- `POST /api/lock/validate` - Validate lock before save

### Advanced Features
- `POST /api/lock/upgrade` - Upgrade lock type
- `GET /api/lock/user-locks` - Get user's active locks
- `DELETE /api/lock/force-release/{lockId}` - Force release (admin)
- `GET /api/lock/monitoring/stats` - Lock statistics
- `POST /api/lock/deadlock/detect` - Detect deadlocks

## Configuration Properties

```properties
# Lock cleanup settings
lock.cleanup.enabled=true
lock.cleanup.interval.ms=300000
lock.cleanup.batch.size=100

# Deadlock detection settings
deadlock.detection.interval.ms=600000

# Lock monitoring settings
lock.monitoring.interval.ms=3600000

# Default lock timeout (minutes)
lock.default.timeout.minutes=30
```

## Best Practices

### 1. Lock Acquisition
- Always acquire locks when opening records for editing
- Use appropriate lock types (READ for viewing, WRITE for editing)
- Handle lock conflicts gracefully with user-friendly messages

### 2. Lock Release
- Always release locks when leaving edit mode
- Implement cleanup in component destroy methods
- Handle browser close/refresh events

### 3. Heartbeat Management
- Automatic heartbeats prevent premature lock expiration
- Adjust heartbeat interval based on lock timeout settings
- Monitor heartbeat failures for connection issues

### 4. Error Handling
- Gracefully handle network failures
- Provide retry mechanisms for transient errors
- Show clear error messages to users

### 5. User Experience
- Show lock status indicators in the UI
- Provide "Force Unlock" options for administrators
- Display remaining lock time to users
- Implement conflict resolution workflows

## Monitoring and Maintenance

### 1. Lock Statistics
Monitor lock usage through the statistics endpoint:
- Active lock count
- Expired lock count
- Conflict frequency
- Deadlock occurrences

### 2. Cleanup Jobs
The system includes automatic cleanup of:
- Expired locks
- Stale distributed locks
- Old conflict records

### 3. Troubleshooting
Common issues and solutions:
- **High lock contention**: Increase lock timeout or implement queue system
- **Frequent deadlocks**: Review lock acquisition patterns
- **Redis connectivity**: Monitor Redis health and implement fallback

## Security Considerations

### 1. Authorization
- Integrate with existing user authentication
- Implement role-based lock permissions
- Audit lock operations for security

### 2. Data Protection
- Encrypt sensitive lock data
- Implement secure Redis communication
- Monitor for unauthorized access attempts

## Testing

### 1. Unit Tests
The system includes comprehensive unit tests for:
- Lock acquisition/release logic
- Conflict detection
- Deadlock resolution
- Cleanup operations

### 2. Integration Tests
Test scenarios:
- Multiple users editing same record
- Lock expiration and renewal
- Network failure recovery
- Browser refresh handling

### 3. Load Testing
Verify performance under load:
- Concurrent lock requests
- High lock contention scenarios
- Redis performance limits

## Migration Guide

### From Existing System
1. **Identify Critical Records**: Start with high-contention record types (NC, Suppliers, etc.)
2. **Phased Rollout**: Implement lock management incrementally
3. **User Training**: Educate users on new conflict resolution workflows
4. **Monitor and Adjust**: Fine-tune timeouts and cleanup intervals based on usage

### Rollback Plan
- Database migration rollback scripts available
- Feature flags to disable lock management
- Fallback to optimistic locking if needed

## Support and Maintenance

### 1. Logging
Lock operations are logged with appropriate levels:
- INFO: Lock acquisitions/releases
- WARN: Conflicts and forced releases  
- ERROR: System failures and deadlocks

### 2. Metrics
Key metrics to monitor:
- Lock acquisition success rate
- Average lock hold time
- Conflict resolution time
- System response times

### 3. Alerts
Set up alerts for:
- High number of active locks
- Frequent deadlocks
- Redis connectivity issues
- Cleanup job failures