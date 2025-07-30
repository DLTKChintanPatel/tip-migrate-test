# Lock Detection System

A comprehensive Angular-based lock detection system for preventing data conflicts in multi-user environments.

## Overview

The Lock Detection System provides real-time lock management to prevent data conflicts when multiple users are editing the same records simultaneously. It includes WebSocket-based communication, visual indicators, conflict resolution dialogs, and automatic refresh mechanisms.

## Features

- **Real-time Lock Detection**: WebSocket/STOMP-based communication for instant lock status updates
- **Visual Indicators**: Clear visual feedback showing lock status and conflicts
- **Conflict Resolution**: User-friendly dialogs for handling lock conflicts
- **Auto-refresh**: Automatic data refresh when conflicts are detected
- **Form State Management**: Tracks unsaved changes and prevents data loss
- **NC Integration**: Seamless integration with NonConformance (NC) workflow components
- **Client-side Caching**: Efficient caching of lock states for better performance

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Components    │    │    Services     │    │   WebSocket     │
│                 │    │                 │    │                 │
│ • LockIndicator │◄──►│ LockDetection   │◄──►│ STOMP Client    │
│ • ConfirmDialog │    │ • Notification  │    │ (stompjs)       │
│ • NC Mixins     │    │ • FormState     │    │                 │
└─────────────────┘    │ • AutoRefresh   │    └─────────────────┘
                       └─────────────────┘              │
┌─────────────────┐    ┌─────────────────┐              │
│   Directives    │    │     Utils       │              │
│                 │    │                 │              ▼
│ • LockAware     │    │ • recordLockUtils│    ┌─────────────────┐
│ • SaveGuard     │    │ • Integration   │    │   Server/Redis  │
└─────────────────┘    └─────────────────┘    │   Pub/Sub       │
                                              └─────────────────┘
```

## Installation

1. **Import the Module**: Add `LockDetectionModule` to your application module:

```typescript
import { LockDetectionModule } from './common/lockDetection';

@NgModule({
  imports: [
    // ... other imports
    LockDetectionModule
  ],
  // ...
})
export class AppModule { }
```

2. **Include Styles**: Import the CSS file in your main stylesheet:

```scss
@import 'src/sm_client/app/common/lockDetection/styles/lockDetection.css';
```

3. **Initialize the System**: Initialize with configuration (optional):

```typescript
import { initializeLockDetection } from './common/lockDetection';

initializeLockDetection({
  websocketUrl: 'ws://localhost:8080/tip-websocket',
  autoRefreshOnConflict: true,
  enableVisualIndicators: true
});
```

## Usage

### Basic Lock Detection

Add lock awareness to any form element:

```html
<input type="text" 
       tipLockAware="123" 
       lockAwareModule="nonconformance"
       [(ngModel)]="data.field">
```

### Save Protection

Protect save operations with conflict checking:

```html
<button tipSaveGuard="123" 
        saveGuardModule="nonconformance"
        (click)="save()">
  Save
</button>
```

### Visual Indicators

Display lock status with visual indicators:

```html
<tip-lock-indicator 
  recordId="123"
  moduleName="nonconformance"
  showDetails="true">
</tip-lock-indicator>
```

### Conflict Dialogs

Include the global conflict dialog component:

```html
<tip-lock-confirm-dialog></tip-lock-confirm-dialog>
```

## Component Integration

### NonConformance (NC) Components

Use the mixin for easy NC component integration:

```typescript
import { NCLockIntegrationMixin } from './common/lockDetection';

@Component({
  selector: 'nc-component',
  templateUrl: './nc.component.html'
})
export class NCComponent extends NCLockIntegrationMixin(BaseComponent) {
  ncId = '123';
  moduleName = 'nonconformance';
  
  constructor(
    private lockFormStateService: LockFormStateService,
    private lockNotificationService: LockNotificationService,
    private lockDetectionService: LockDetectionService
  ) {
    super();
  }
  
  async save() {
    return this.onSaveRequested(() => {
      // Your save logic here
      return this.apiService.saveNC(this.data);
    });
  }
}
```

## Services

### LockDetectionService

Core service for WebSocket communication and lock management:

```typescript
// Subscribe to lock events
this.lockDetectionService.subscribeLockEvents('nonconformance', '123', 'DEFAULT')
  .subscribe(lockChange => {
    console.log('Lock status changed:', lockChange);
  });

// Acquire/release locks
this.lockDetectionService.acquireLock('nonconformance', '123', 'DEFAULT');
this.lockDetectionService.releaseLock('nonconformance', '123', 'DEFAULT');
```

### LockFormStateService

Manages form state and tracks changes:

```typescript
// Register a form for lock management
this.lockFormStateService.registerForm('123', 'nonconformance', 'DEFAULT')
  .subscribe(formState => {
    console.log('Form state:', formState);
  });

// Update form data
this.lockFormStateService.updateFormData('123', 'nonconformance', 'DEFAULT', {
  field: 'new value'
});

// Attempt save with lock checking
this.lockFormStateService.attemptSave('123', 'nonconformance', 'DEFAULT', () => {
  return this.saveToAPI();
});
```

### LockNotificationService

Handles user notifications and conflict dialogs:

```typescript
// Show custom notification
this.lockNotificationService.showLockConflictNotification(
  '123', 
  'nonconformance', 
  'Record is locked by another user', 
  'warning'
);
```

### AutoRefreshService

Manages automatic data refresh on conflicts:

```typescript
// Configure auto-refresh
this.autoRefreshService.configure({
  enabled: true,
  intervalMs: 30000,
  refreshOnLockLost: true
});

// Request manual refresh
this.autoRefreshService.requestRefresh({
  recordId: '123',
  moduleName: 'nonconformance',
  businessUnit: 'DEFAULT',
  reason: 'conflict',
  timestamp: new Date()
});
```

## Configuration

Configure the system using the `LockDetectionConfig` interface:

```typescript
const config: LockDetectionConfig = {
  websocketUrl: 'ws://localhost:8080/tip-websocket',
  reconnectAttempts: 5,
  reconnectDelay: 2000,
  heartbeatInterval: 4000,
  defaultBusinessUnit: 'DEFAULT',
  enableDebugLogging: false,
  notificationDuration: 5000,
  autoRefreshOnConflict: true,
  lockTimeoutMinutes: 30
};

// Use in module import
LockDetectionModule.forRoot(config)
```

## Event Handling

The system emits custom events that components can listen to:

```typescript
// Listen for refresh requests
window.addEventListener('lock-conflict-refresh', (event) => {
  const { recordId, moduleName } = event.detail;
  this.refreshData(recordId, moduleName);
});

// Listen for save requests
window.addEventListener('tip-save-requested', (event) => {
  const { recordId, moduleName, unsavedChanges } = event.detail;
  this.handleSave(recordId, moduleName, unsavedChanges);
});

// Listen for discard changes
window.addEventListener('lock-discard-changes', (event) => {
  const { recordId, moduleName } = event.detail;
  this.discardChanges(recordId, moduleName);
});
```

## Styling

The system includes comprehensive CSS for visual indicators:

### CSS Classes

- `.tip-lock-aware`: Applied to lock-aware elements
- `.tip-lock-aware--locked-by-me`: Element locked by current user
- `.tip-lock-aware--locked-by-other`: Element locked by another user
- `.tip-lock-aware--readonly`: Element in read-only mode
- `.tip-lock-aware--dirty`: Element has unsaved changes
- `.tip-save-guard--can-save`: Save operation allowed
- `.tip-save-guard--cannot-save`: Save operation blocked

### Customization

Override default styles by providing your own CSS:

```scss
.tip-lock-aware--locked-by-other {
  border-left: 5px solid #ff0000;
  background-color: rgba(255, 0, 0, 0.1);
}

.nc-readonly-mode::before {
  content: 'LOCKED';
  background-color: #ff6b6b;
}
```

## Testing

Test lock detection functionality:

```typescript
describe('Lock Detection', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LockDetectionModule]
    });
  });

  it('should detect lock conflicts', () => {
    const service = TestBed.inject(LockDetectionService);
    // Test lock detection logic
  });

  it('should show conflict dialogs', () => {
    const component = TestBed.createComponent(LockConfirmDialogComponent);
    // Test dialog behavior
  });
});
```

## Troubleshooting

### Common Issues

1. **WebSocket Connection Failed**
   - Check if the WebSocket server is running
   - Verify the WebSocket URL configuration
   - Check for proxy/firewall issues

2. **Lock Indicators Not Showing**
   - Ensure CSS files are properly imported
   - Check if directives are applied correctly
   - Verify that the module is imported

3. **Conflicts Not Detected**
   - Check WebSocket connection status
   - Verify STOMP topic subscriptions
   - Ensure recordId and moduleName are correct

### Debug Mode

Enable debug logging:

```typescript
initializeLockDetection({
  enableDebugLogging: true
});
```

### Connection Status

Check connection status programmatically:

```typescript
this.lockDetectionService.getConnectionStatus().subscribe(connected => {
  console.log('WebSocket connected:', connected);
});
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies

- Angular 18+
- RxJS 7+
- stompjs 2.3+
- Bootstrap 5+ (for styling)
- Font Awesome 4+ (for icons)

## License

This lock detection system is part of the TIP Quality Assurance application.

---

For questions or support, contact the development team.