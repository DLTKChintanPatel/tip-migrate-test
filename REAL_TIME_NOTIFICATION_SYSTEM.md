# Real-Time Notification System for Lock Management

## Overview

This comprehensive notification system provides real-time alerts and user interface components for managing record locks across multiple users and sessions. It addresses the critical issue of data conflicts when multiple users are editing the same record simultaneously.

## Features Implemented

### ✅ Core Features
- **Toast Notifications**: Real-time toast notifications for lock acquisition/release events
- **Modal Dialogs**: Advanced lock conflict resolution modals with multiple action options
- **Status Indicators**: Visual indicators showing lock status with customizable positioning and styling
- **Progressive Escalation**: Automatic escalation of lock conflicts with configurable timeouts
- **User Preferences**: Comprehensive notification customization system
- **Multi-language Support**: Full internationalization support through existing vari system
- **Accessibility Compliance**: WCAG compliant UI with screen reader support and keyboard navigation
- **Browser Notifications**: Native browser notification API integration
- **WebSocket Integration**: Seamless integration with existing WebSocket/STOMP infrastructure

### 🏗️ Architecture

The system is built using Angular 18 and integrates with the existing TIP architecture:

```
┌─────────────────────────────────────────────────────┐
│                 Client Layer                        │
├─────────────────────────────────────────────────────┤
│  Components:                                        │
│  • LockStatusIndicatorComponent                     │
│  • NotificationPreferencesComponent                 │
│  • LockConflictResolutionComponent                  │
│  • SampleLockIntegrationComponent (Demo)            │
├─────────────────────────────────────────────────────┤
│  Services:                                          │
│  • RealTimeNotificationService                      │
│  • LockNotificationIntegrationService               │
├─────────────────────────────────────────────────────┤
│  Infrastructure:                                    │
│  • NotificationService (WebSocket/STOMP)            │
│  • MessageDialogBoxService (Existing)               │
│  • AngularDataService (Language Support)            │
└─────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────┐
│              WebSocket Layer                        │
│  • STOMP Protocol                                   │
│  • Topic Subscriptions: /topics/{module}{id}{bu}   │
│  • Redis Pub/Sub Backend (Proposed)                │
└─────────────────────────────────────────────────────┘
```

## Components

### 1. RealTimeNotificationService
**Location**: `code/client/src/sm_client/app/common/notification/realTimeNotificationService.service.ts`

**Purpose**: Core service that manages all notification functionality.

**Key Features**:
- WebSocket subscription management
- Toast notification handling using toastr library
- Browser notification API integration
- Lock status tracking
- Progressive conflict escalation
- User preference management

**Usage**:
```typescript
constructor(private notificationService: RealTimeNotificationService) {}

// Subscribe to lock events
this.notificationService.subscribeToLockEvents('nonconformance', 12345, 'MAIN', component);

// Update preferences
this.notificationService.updateNotificationPreferences({
    showToasts: true,
    toastPosition: 'top-right',
    escalationTimeoutMinutes: 5
});
```

### 2. LockStatusIndicatorComponent
**Location**: `code/client/src/sm_client/app/components/lockStatusIndicator/`

**Purpose**: Visual indicator component showing current lock status.

**Features**:
- Customizable size (small, medium, large)
- Flexible positioning (top-left, top-right, bottom-left, bottom-right, inline)
- Tooltip support with lock details
- Pulse animation for locked records
- Accessibility compliant

**Usage**:
```html
<lock-status-indicator 
    moduleName="nonconformance"
    [recordId]="12345"
    businessUnit="MAIN"
    position="top-right"
    size="medium"
    [showTooltip]="true">
</lock-status-indicator>
```

### 3. LockConflictResolutionComponent
**Location**: `code/client/src/sm_client/app/components/lockConflictResolution/`

**Purpose**: Advanced modal dialog for resolving lock conflicts.

**Features**:
- Multiple resolution options (Refresh, Wait, Force Override)
- Escalation mode with enhanced options
- Countdown timers for auto-actions
- Comprehensive lock information display
- Keyboard navigation support

**Actions Available**:
- **Refresh**: Reload page to get latest data
- **Wait**: Monitor until lock is released
- **Force Override**: Override lock (with confirmation)
- **Escalate**: Advanced override options after timeout

### 4. NotificationPreferencesComponent
**Location**: `code/client/src/sm_client/app/components/notificationPreferences/`

**Purpose**: User interface for customizing notification settings.

**Settings Available**:
- Toast notification enable/disable
- Toast position and duration
- Browser notification permissions
- Sound notification enable/disable
- Lock conflict escalation timeout
- Test functions for all notification types

### 5. LockNotificationIntegrationService
**Location**: `code/client/src/sm_client/app/common/notification/lockNotificationIntegrationService.service.ts`

**Purpose**: Simplified integration service for easy adoption.

**Key Methods**:
```typescript
// Easy integration
enableLockNotifications(moduleName, recordId, businessUnit, component, options);

// Show conflict resolution
showLockConflictResolutionModal(lockEvent, options);

// Show preferences
showNotificationPreferencesModal();

// Get lock status
getLockStatus(moduleName, recordId, businessUnit);
```

## Integration Guide

### Quick Integration

1. **Import the integration service**:
```typescript
import { LockNotificationIntegrationService } from '../../common/notification/lockNotificationIntegrationService.service';
```

2. **Enable notifications in ngOnInit**:
```typescript
ngOnInit() {
    this.lockNotificationService.enableLockNotifications(
        'nonconformance',  // module name
        this.recordId,     // record ID
        this.businessUnit, // business unit
        this,              // component instance
        {
            showStatusIndicator: true,
            statusIndicatorPosition: 'top-right',
            autoResolveConflicts: true
        }
    );
}
```

3. **Clean up in ngOnDestroy**:
```typescript
ngOnDestroy() {
    this.lockNotificationService.disableLockNotifications(
        'nonconformance',
        this.recordId,
        this.businessUnit
    );
}
```

### Advanced Integration

For more control, use the `RealTimeNotificationService` directly:

```typescript
// Custom notification handler
this.realTimeNotificationService.subscribeToLockEvents(
    moduleName,
    recordId,
    businessUnit,
    {
        name: 'MyComponent',
        onNotificationArrived: (data, topic) => {
            // Custom handling logic
            this.handleLockEvent(data);
        }
    }
);
```

## Language Support

The system uses the existing TIP language system (`vari`) and includes comprehensive language keys:

**Key Categories**:
- Toast notification messages
- Lock conflict descriptions
- Action button labels
- Status indicators
- Error messages
- Accessibility labels

**Language File**: `code/client/src/sm_client/app/common/notification/notificationLanguageKeys.ts`

## Accessibility Features

- **Screen Reader Support**: All components include proper ARIA labels and descriptions
- **Keyboard Navigation**: Full keyboard support with proper focus management
- **High Contrast Mode**: Automatic adaptation for high contrast displays
- **Reduced Motion**: Respects user's motion preferences
- **Semantic HTML**: Proper use of semantic elements and roles

## Browser Notification Support

The system integrates with the native Browser Notification API:

**Features**:
- Permission request handling
- Notification with custom icons and messages
- Automatic fallback when not supported
- User preference controls

**Browser Support**:
- Chrome 22+
- Firefox 22+
- Safari 7+
- Edge 14+

## WebSocket Integration

The system extends the existing `NotificationService` which uses:
- **Protocol**: WebSocket with STOMP
- **Topic Format**: `/topics/{moduleName}{recordId}{businessUnit}`
- **Message Format**: JSON with `lockAction` field
- **Actions**: ACQUIRED, RELEASED, CONFLICT, TIMEOUT

**Proposed Backend Enhancement**:
The system is designed to work with a Redis Pub/Sub backend for cross-server synchronization as described in the original ticket 2224393.

## Testing

### Manual Testing
The system includes comprehensive test functionality:

1. **Sample Integration Component**: 
   - Located at `code/client/src/sm_client/app/components/sampleLockIntegration/`
   - Demonstrates all features
   - Includes test buttons and state display

2. **Test Functions**:
   - Toast notification testing
   - Browser notification testing
   - Sound notification testing
   - Full conflict resolution workflow

### Automated Testing
Components are built with testability in mind:
- Dependency injection for easy mocking
- Observable patterns for async testing
- Clear separation of concerns

## Performance Considerations

- **Memory Management**: Automatic cleanup of subscriptions and timeouts
- **Event Throttling**: Prevents notification spam
- **Lazy Loading**: Components can be loaded on demand
- **Efficient DOM Updates**: Uses OnPush change detection where appropriate

## Security Considerations

- **XSS Prevention**: All user inputs are properly sanitized
- **CSRF Protection**: Uses existing Angular HTTP interceptors
- **Permission Validation**: Lock actions require proper authorization
- **Rate Limiting**: Prevents notification abuse

## Deployment

### Dependencies Added
The system uses existing dependencies:
- `toastr` (already in package.json)
- `ngx-bootstrap/modal` (already in package.json)
- Native Browser APIs (no additional dependencies)

### Module Registration
Components are automatically registered in `app.module.ts`:
- `LockStatusIndicatorModule`
- `NotificationPreferencesModule`
- `LockConflictResolutionModule`

### Configuration
No additional configuration required. The system uses:
- Existing WebSocket configuration
- Browser localStorage for user preferences
- Existing language system

## Future Enhancements

1. **Push Notifications**: Integration with service workers for background notifications
2. **Analytics**: Tracking of lock conflict patterns
3. **Mobile Support**: Enhanced mobile-specific notifications
4. **Admin Dashboard**: Centralized lock management interface
5. **Custom Sound Support**: User-uploadable notification sounds

## Troubleshooting

### Common Issues

1. **Notifications Not Appearing**:
   - Check browser notification permissions
   - Verify WebSocket connection
   - Check console for errors

2. **Toast Position Not Working**:
   - Verify toastr CSS is loaded
   - Check for CSS conflicts

3. **Lock Status Not Updating**:
   - Verify WebSocket subscription
   - Check topic name format
   - Ensure proper cleanup in ngOnDestroy

### Debug Mode
Enable debug logging by setting:
```typescript
// In browser console
localStorage.setItem('lockNotificationDebug', 'true');
```

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify WebSocket connectivity
3. Test with the sample integration component
4. Review the comprehensive documentation in each component

---

**Generated with [Claude Code](https://claude.ai/code)**

**Co-Authored-By: Claude <noreply@anthropic.com>**