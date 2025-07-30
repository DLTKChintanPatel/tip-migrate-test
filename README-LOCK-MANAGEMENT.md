# TIP Record Lock State Management System

## Overview

This comprehensive Angular lock state management system prevents data overwrites when multiple users access the same NC (Non-Conformance) records simultaneously. The system provides real-time lock status updates, conflict detection, optimistic locking patterns, and seamless integration with existing TIP application architecture.

## Features

### 🔒 Core Lock Management
- **Real-time Lock Status**: WebSocket-based real-time lock state synchronization
- **Optimistic Locking**: Prevents save conflicts with version checking
- **Cross-Tab Synchronization**: Maintains lock state across multiple browser tabs
- **Automatic Lock Refresh**: Keeps locks active with heartbeat mechanism
- **Lock Conflict Detection**: Identifies and notifies users of lock conflicts

### 🎯 User Experience
- **Visual Lock Indicators**: Clear visual feedback for lock states
- **Conflict Notifications**: Non-intrusive conflict alerts with actions
- **Form State Management**: Automatic form disabling/enabling based on lock status
- **Unsaved Changes Detection**: Tracks and warns about unsaved modifications
- **Lock Acquisition UI**: Intuitive lock acquisition and release controls

### 🔧 Technical Features
- **Performance Optimized**: Debounced updates and efficient state management
- **Accessibility Compliant**: WCAG 2.1 AA compliant with proper ARIA support
- **Mobile Responsive**: Optimized for all device sizes
- **Memory Leak Prevention**: Proper cleanup and subscription management
- **Error Handling**: Comprehensive error handling with fallback mechanisms

## Architecture

### Components

#### 1. RecordLockStateService
**Location**: `src/sm_client/app/services/record-lock-state.service.ts`

Core service managing lock states with features:
- Lock acquisition and release
- Real-time WebSocket subscriptions
- Cross-tab synchronization via BroadcastChannel
- Optimistic lock version checking
- Conflict detection and resolution

```typescript
// Initialize lock state for a record
lockStateService.initializeLockState(recordId).subscribe(state => {
  console.log('Lock state:', state);
});

// Acquire a lock
const acquired = await lockStateService.acquireLock(recordId);

// Check if record can be saved
const canSave = await lockStateService.canSaveRecord(recordId, version);
```

#### 2. LockStatusIndicatorComponent
**Location**: `src/sm_client/app/components/lockStatusIndicator/lock-status-indicator.component.ts`

Visual component displaying current lock status:
- Color-coded lock states (green/blue/red/yellow)
- Tooltips with detailed lock information
- Auto-refresh indicators
- Conflict warnings

```html
<tip-lock-status-indicator 
  [recordId]="recordId" 
  [showText]="true"
  [showAutoRefresh]="true"
  [size]="'medium'">
</tip-lock-status-indicator>
```

#### 3. LockConflictNotificationComponent
**Location**: `src/sm_client/app/components/lockConflictNotification/lock-conflict-notification.component.ts`

Handles conflict notifications with:
- Toast-style notifications
- Action buttons (Refresh, Try Lock, Force Refresh)
- Auto-dismiss capabilities
- Batch conflict management

```html
<tip-lock-conflict-notification></tip-lock-conflict-notification>
```

#### 4. OptimisticLockDirective
**Location**: `src/sm_client/app/directives/optimistic-lock.directive.ts`

Form-level directive providing:
- Automatic lock acquisition on focus
- Form state management
- Unsaved changes detection
- Optimistic save operations

```html
<form 
  [tipOptimisticLock]="recordId"
  [optimisticLockVersion]="record.version"
  [autoAcquireLock]="true"
  (lockStateChange)="onLockStateChange($event)">
  <!-- Form content -->
</form>
```

### Integration Pattern

```typescript
export class MyComponent implements OnInit, OnDestroy {
  recordId: RecordIdentifier = {
    moduleName: 'NC',
    recordId: 12345,
    businessUnit: 'MAIN'
  };

  ngOnInit() {
    // Initialize lock state
    this.lockStateService.initializeLockState(this.recordId)
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.updateUI(state);
      });
  }

  async saveRecord() {
    const canSave = await this.lockStateService.canSaveRecord(
      this.recordId, 
      this.record.version
    );
    
    if (canSave) {
      // Perform save operation
      await this.performSave();
    }
  }
}
```

## Installation & Setup

### 1. Import the Module

Add to your main app module or feature module:

```typescript
import { RecordLockManagementModule } from './modules/record-lock-management.module';

@NgModule({
  imports: [
    // ... other imports
    RecordLockManagementModule
  ]
})
export class AppModule { }
```

### 2. Include Styles

Add to your main stylesheet or angular.json:

```scss
@import './app/styles/record-lock-styles.css';
```

### 3. Add Global Notification Component

Add to your main app component template:

```html
<tip-lock-conflict-notification></tip-lock-conflict-notification>
```

## Usage Examples

### Basic Lock Status Display

```html
<div class="card">
  <div class="card-header d-flex justify-content-between">
    <h4>Record #{{ recordId.recordId }}</h4>
    <tip-lock-status-indicator [recordId]="recordId"></tip-lock-status-indicator>
  </div>
  <div class="card-body">
    <!-- Content -->
  </div>
</div>
```

### Form with Optimistic Locking

```html
<form 
  [tipOptimisticLock]="recordId"
  [optimisticLockVersion]="record.version"
  [autoAcquireLock]="true"
  [preventEditWhenLocked]="true"
  (lockStateChange)="onLockStateChange($event)">
  
  <div class="form-group">
    <label>Description</label>
    <textarea 
      name="description" 
      class="form-control"
      [(ngModel)]="record.description">
    </textarea>
  </div>
  
  <button 
    type="button" 
    class="btn btn-primary"
    [disabled]="!canSave"
    (click)="saveRecord()">
    Save
  </button>
</form>
```

### Manual Lock Management

```typescript
export class ManualLockComponent {
  async acquireLock() {
    const acquired = await this.lockStateService.acquireLock(this.recordId);
    if (acquired) {
      this.enableEditing();
    } else {
      this.showLockConflict();
    }
  }

  async releaseLock() {
    await this.lockStateService.releaseLock(this.recordId);
    this.disableEditing();
  }

  async saveWithLockCheck() {
    const canSave = await this.lockStateService.canSaveRecord(
      this.recordId, 
      this.record.version
    );
    
    if (canSave) {
      try {
        await this.performSave();
        this.showSuccess('Record saved successfully');
      } catch (error) {
        this.showError('Save failed: ' + error.message);
      }
    } else {
      this.showError('Cannot save: Record has been modified by another user');
    }
  }
}
```

## Configuration

### Service Configuration

The RecordLockStateService can be configured with custom intervals:

```typescript
// In your service provider configuration
{
  provide: RecordLockStateService,
  useFactory: (notificationService, nonconformanceService, angularDataService) => {
    const service = new RecordLockStateService(
      notificationService, 
      nonconformanceService, 
      angularDataService
    );
    
    // Configure custom intervals (in milliseconds)
    service.heartbeatInterval = 30000;    // 30 seconds
    service.lockRefreshInterval = 60000;  // 1 minute
    
    return service;
  },
  deps: [NotificationService, NonconformanceService, AngularDataService]
}
```

### WebSocket Topic Configuration

Lock events are broadcast on WebSocket topics using the pattern:
```
/topics/{moduleName}{recordId}{businessUnit}
```

Example: `/topics/NC12345MAIN`

## Styling and Theming

### CSS Classes

The system provides CSS classes for different lock states:

- `.tip-locked-self` - Record locked by current user
- `.tip-locked-other` - Record locked by another user  
- `.tip-lock-conflict` - Lock conflict detected
- `.tip-unsaved-changes` - Form has unsaved changes

### Customization

Override default styles by targeting the CSS classes:

```scss
.tip-locked-self {
  border-left: 4px solid #your-color !important;
  background-color: rgba(your-color, 0.05);
}

.lock-status-indicator {
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 4px;
}
```

## Performance Considerations

### Optimization Features

1. **Debounced Updates**: Form change detection is debounced to prevent excessive processing
2. **Efficient Subscriptions**: WebSocket subscriptions are managed efficiently with cleanup
3. **Memory Leak Prevention**: Proper subscription cleanup in ngOnDestroy
4. **Selective Updates**: Only relevant UI elements are updated when lock state changes

### Best Practices

1. **Component Cleanup**: Always implement OnDestroy and clean up subscriptions
2. **Selective Lock Acquisition**: Only acquire locks when necessary (e.g., on edit focus)
3. **Batch Operations**: Use the conflict notification system for handling multiple conflicts
4. **Error Handling**: Implement proper error handling for lock operations

## Browser Support

- **WebSocket Support**: Modern browsers with WebSocket support
- **BroadcastChannel Support**: Chrome 54+, Firefox 38+, Safari 15.4+
- **Fallback**: Degrades gracefully in older browsers

## Troubleshooting

### Common Issues

1. **Locks Not Releasing**: Ensure components implement OnDestroy properly
2. **Cross-Tab Sync Issues**: Check BroadcastChannel browser support
3. **WebSocket Connection Issues**: Verify WebSocket server configuration
4. **Performance Issues**: Check for memory leaks in component cleanup

### Debug Mode

Enable debug logging:

```typescript
// In development environment
if (!environment.production) {
  console.log('Lock state debug:', lockState);
}
```

## API Reference

### RecordLockStateService Methods

| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `initializeLockState` | `recordId: RecordIdentifier` | `Observable<LockState>` | Initialize lock state for a record |
| `acquireLock` | `recordId: RecordIdentifier` | `Promise<boolean>` | Acquire lock on a record |
| `releaseLock` | `recordId: RecordIdentifier, cleanup?: boolean` | `Promise<boolean>` | Release lock on a record |
| `canSaveRecord` | `recordId: RecordIdentifier, version?: number` | `Promise<boolean>` | Check if record can be saved |
| `getCurrentLockState` | `recordId: RecordIdentifier` | `LockState \| null` | Get current lock state |
| `refreshLockStatus` | `recordId: RecordIdentifier` | `Promise<void>` | Force refresh lock status |

### Data Structures

```typescript
interface RecordIdentifier {
  moduleName: string;
  recordId: number;
  businessUnit: string;
  recordType?: string;
}

interface LockState {
  isLocked: boolean;
  lockInfo?: RecordLockInfo;
  lockOwner?: string;
  lockTime?: Date;
  conflictDetected?: boolean;
  optimisticLockVersion?: number;
}

interface LockConflict {
  recordId: RecordIdentifier;
  conflictType: 'save_conflict' | 'lock_conflict' | 'stale_data';
  lockInfo: RecordLockInfo;
  message: string;
}
```

## Testing

### Unit Tests

Test components and services using Angular testing utilities:

```typescript
describe('RecordLockStateService', () => {
  let service: RecordLockStateService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RecordLockStateService]
    });
    service = TestBed.inject(RecordLockStateService);
  });

  it('should acquire lock successfully', async () => {
    const recordId = { moduleName: 'NC', recordId: 123, businessUnit: 'MAIN' };
    const acquired = await service.acquireLock(recordId);
    expect(acquired).toBe(true);
  });
});
```

### Integration Tests

Test the complete lock workflow:

```typescript
it('should prevent concurrent edits', async () => {
  // User 1 acquires lock
  const lock1 = await service1.acquireLock(recordId);
  expect(lock1).toBe(true);
  
  // User 2 attempts to acquire same lock
  const lock2 = await service2.acquireLock(recordId);
  expect(lock2).toBe(false);
  
  // Verify conflict is detected
  const conflicts = await service2.getLockConflicts().pipe(take(1)).toPromise();
  expect(conflicts.length).toBeGreaterThan(0);
});
```

## Contributing

1. Follow the existing code patterns and architecture
2. Ensure all components implement proper cleanup
3. Add comprehensive tests for new features
4. Update documentation for any API changes
5. Verify cross-browser compatibility

## Support

For issues or questions about the lock management system:

1. Check the troubleshooting section above
2. Review the integration examples
3. Ensure proper module imports and setup
4. Verify WebSocket connectivity and server configuration