# Multi-Session Detection System - Integration Guide

## Overview
This system provides comprehensive multi-session detection and conflict management for TIP QA applications, preventing data overwrites when multiple users or browser tabs access the same record simultaneously.

## Features Implemented

### ✅ Backend Components (Java/Spring)
- **MultiSessionDetectionController**: REST endpoints for session management
- **MultiSessionDetectionService**: Core business logic for session tracking
- **RedisSessionSyncService**: Cross-server synchronization (ready for Redis)
- **DTOs**: Comprehensive data transfer objects for all session operations
- **WebSocket Integration**: Real-time notifications via existing STOMP infrastructure

### ✅ Frontend Components (Angular/TypeScript)
- **MultiSessionDetectionService**: Client-side session management
- **EnhancedRecordLockUtils**: Integration with existing record locking
- **SessionConflictAlertComponent**: UI component for displaying conflicts
- **Real-time WebSocket**: Live session updates and conflict notifications

### ✅ Core Functionality
- Session registration and tracking across browser tabs
- Multi-user conflict detection with detailed information
- Save pre-flight checks to prevent data overwrites
- Real-time notifications for session events
- Cross-server synchronization architecture (Redis-ready)
- Session heartbeat and automatic cleanup
- Comprehensive conflict resolution guidance

## Quick Integration Steps

### 1. Backend Integration

#### Add to your component/service class:
```java
@Autowired
private MultiSessionDetectionService multiSessionService;

@Autowired 
private EnhancedRecordLockUtils enhancedRecordLockUtils;
```

#### In your record opening method:
```java
// Register session when opening a record
SessionStatusDTO status = multiSessionService.registerSession(
    recordId, moduleCode, userId, sessionId, businessUnit, browserTabId);

if (status.hasConflicts()) {
    // Handle conflicts - show warning to user
}
```

#### Before save operations:
```java
// Check for conflicts before saving
SessionStatusDTO conflictCheck = multiSessionService.checkForConflicts(
    recordId, moduleCode, userId, sessionId, businessUnit, browserTabId, lastModifiedTime);

if (conflictCheck.hasConflicts() || conflictCheck.isRequiresRefresh()) {
    // Block save and require refresh
    throw new ConflictException("Conflicts detected: " + conflictCheck.getMessage());
}
```

### 2. Frontend Integration

#### Add to your component:
```typescript
import { MultiSessionDetectionService } from '../common/sessionTracking/multiSessionDetection.service';
import { EnhancedRecordLockUtils, SavePreflightCheck } from '../utils/enhancedRecordLockUtils';

constructor(
    private multiSessionService: MultiSessionDetectionService,
    private enhancedRecordLockUtils: EnhancedRecordLockUtils
) {}
```

#### Register session when opening record:
```typescript
ngOnInit() {
    this.multiSessionService.registerSession(
        this.recordId, 
        this.moduleCode, 
        this.businessUnit, 
        this.userId
    ).subscribe(status => {
        if (status.hasConflicts) {
            this.showConflictWarning(status.message);
        }
    });
}
```

#### Enhanced save with conflict detection:
```typescript
save() {
    this.enhancedRecordLockUtils.performEnhancedSave(
        () => this.performActualSave(),
        this.lastModifiedTime
    ).subscribe(result => {
        if ('error' in result) {
            this.handleSaveError(result.error, result.requiresRefresh);
        } else {
            this.handleSaveSuccess(result);
        }
    });
}
```

### 3. UI Component Integration

#### Add to your template:
```html
<!-- Add session conflict alert to your record forms -->
<tip-session-conflict-alert
    [recordId]="recordId"
    [moduleCode]="moduleCode" 
    [businessUnit]="businessUnit"
    [showDetailsExpanded]="false"
    (refreshRequested)="refreshRecord()"
    (saveBlocked)="handleSaveBlocked($event)">
</tip-session-conflict-alert>

<!-- Your existing form content -->
<form>
    <!-- ... your form fields ... -->
    
    <button type="submit" 
            [disabled]="saveIsBlocked"
            (click)="save()">
        Save
    </button>
</form>
```

#### Handle events in component:
```typescript
saveIsBlocked = false;
conflictReason = '';

handleSaveBlocked(event: {blocked: boolean, reason: string}) {
    this.saveIsBlocked = event.blocked;
    this.conflictReason = event.reason;
    
    if (event.blocked) {
        this.showMessage('warning', 'Save Blocked', event.reason);
    }
}

refreshRecord() {
    // Implement your record refresh logic
    this.loadRecord();
}
```

## Configuration

### Application Properties
```properties
# Multi-session detection settings
tipqa.session.timeout-minutes=30
tipqa.session.heartbeat-interval-minutes=5
tipqa.session.cleanup-interval-minutes=10

# Redis configuration (optional - for cross-server sync)
spring.profiles.active=redis
redis.host=localhost
redis.port=6379
redis.database=0
redis.timeout=2000
redis.pool.max-active=50
redis.pool.max-idle=10
```

### Module Imports
Add to your Angular module:
```typescript
import { SessionManagementModule } from './components/sessionManagement/sessionManagement.module';

@NgModule({
    imports: [
        // ... other imports
        SessionManagementModule
    ]
})
export class YourModule { }
```

## API Endpoints

### REST Endpoints
- `POST /registerSession` - Register new session
- `PUT /updateSessionActivity` - Update session heartbeat  
- `DELETE /unregisterSession` - Remove session
- `POST /checkSessionConflicts` - Check for save conflicts
- `POST /getActiveSessions` - Get all active sessions

### WebSocket Topics
- `/topics/multi-session-{moduleCode}-{recordId}-{businessUnit}` - Record-specific notifications
- `/topics/sessions` - General session activity

## Real-World Usage Scenarios

### Scenario 1: Single User, Multiple Tabs
- **Detection**: System detects user has 3 tabs open for same NC record
- **User Experience**: Info alert shows "Multiple tabs detected" 
- **Save Behavior**: Save allowed, but user warned about tab confusion

### Scenario 2: Multiple Users, Same Record
- **Detection**: User A opens record, then User B opens same record
- **User Experience**: Both users see "Multi-user alert" with active user list
- **Save Behavior**: Last to save wins, but users are warned about conflicts

### Scenario 3: Conflicting Edits
- **Detection**: User A makes changes, User B also makes changes, User A tries to save
- **User Experience**: "SAVE BLOCKED" message with requirement to refresh
- **Save Behavior**: Save is prevented until user refreshes to see latest changes

## Production Deployment

### Redis Integration
To enable cross-server session synchronization in production:

1. **Install Redis server**
2. **Uncomment Redis configuration** in `RedisConfig.java`
3. **Add Redis dependencies** to `pom.xml`:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<dependency>
    <groupId>io.lettuce</groupId>
    <artifactId>lettuce-core</artifactId>
</dependency>
```
4. **Activate Redis profile**: `spring.profiles.active=redis`

### Database Tables (Optional)
For persistent session storage, create these tables:
```sql
CREATE TABLE active_sessions (
    id VARCHAR(255) PRIMARY KEY,
    record_id BIGINT NOT NULL,
    module_code VARCHAR(50) NOT NULL,
    user_id VARCHAR(100) NOT NULL,
    session_id VARCHAR(255) NOT NULL,
    browser_tab_id VARCHAR(255),
    business_unit VARCHAR(50) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    last_activity TIMESTAMP NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    phase VARCHAR(100),
    is_editing BOOLEAN DEFAULT FALSE,
    INDEX idx_record (module_code, record_id, business_unit),
    INDEX idx_user (user_id),
    INDEX idx_activity (last_activity)
);
```

## Testing

### Unit Tests
- Session registration and cleanup
- Conflict detection logic
- Cross-server synchronization
- WebSocket message handling

### Integration Tests
- Full workflow: open → edit → save → close
- Multi-user scenarios
- Browser tab management
- Real-time notifications

### Load Testing
- Multiple concurrent users
- High session turnover
- WebSocket connection limits
- Redis performance under load

## Monitoring

### Key Metrics
- Active session count per record
- Session conflict frequency
- Average session duration
- WebSocket connection health
- Redis synchronization latency

### Alerts
- High conflict rates (>10% of saves blocked)
- Session cleanup failures
- WebSocket disconnections
- Redis connection issues

## Troubleshooting

### Common Issues
1. **Sessions not expiring**: Check cleanup interval settings
2. **Conflicts not detected**: Verify WebSocket connections
3. **Cross-server sync failing**: Check Redis connectivity
4. **UI not updating**: Verify Angular service subscriptions

### Debug Logging
Enable debug logging:
```properties
logging.level.com.tiptech.tipqaweb.service.MultiSessionDetectionService=DEBUG
logging.level.com.tiptech.tipqaweb.controller.MultiSessionDetectionController=DEBUG
```

## Future Enhancements

### Planned Features
- **Optimistic locking** integration with database versioning
- **Real-time collaboration** indicators (like Google Docs)
- **Session handoff** between devices for same user
- **Advanced conflict resolution** with merge capabilities
- **Audit trail** for session activities and conflicts

### Performance Optimizations
- Session data compression for Redis storage
- Batch session updates to reduce network traffic
- Client-side session caching with periodic sync
- Intelligent heartbeat frequency based on activity

## Support

For implementation assistance or issues:
1. Check the integration examples above
2. Review the comprehensive test cases
3. Enable debug logging for detailed troubleshooting
4. Monitor WebSocket and session metrics

This system provides robust multi-session detection while maintaining compatibility with existing TIP QA architecture and user workflows.