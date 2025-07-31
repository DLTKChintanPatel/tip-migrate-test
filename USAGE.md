# TIP Lock Management System - Usage Guide

This document provides comprehensive usage instructions for the TIP Lock Management System, designed to prevent data overwrites when multiple users are editing records simultaneously.

## Overview

The lock management system consists of:
- **WebSocket Service**: Real-time lock status updates
- **Lock Status Indicators**: Visual feedback for locked records
- **Conflict Resolution Modals**: Handle concurrent editing scenarios
- **Warning Dialogs**: User-friendly conflict notifications
- **Admin Dashboard**: Monitor and manage locks system-wide
- **History & Audit Trail**: Track lock usage and conflicts
- **User Preferences**: Customizable lock behavior

## Quick Start

### 1. Basic Integration with Lock Manager Directive (Recommended)

```html
<div class="my-form" 
     tipLockManager 
     recordId="12345" 
     moduleCode="NC" 
     businessUnit="BU01"
     [userData]="currentUser"
     [autoAcquireLock]="true"
     [showLockIndicator]="true">
  
  <!-- Your form content here -->
  <input type="text" [(ngModel)]="record.field1">
  <textarea [(ngModel)]="record.description"></textarea>
  
  <button type="button" (click)="save()">Save</button>
  <button type="button" class="tip-lock-allowed" (click)="cancel()">Cancel</button>
</div>
```

### 2. Individual Field Protection

```html
<input type="text" 
       tipLockProtected 
       recordId="12345" 
       moduleCode="NC" 
       businessUnit="BU01"
       protectionMode="disable"
       [(ngModel)]="record.field">

<button tipLockProtected 
        recordId="12345" 
        moduleCode="NC" 
        businessUnit="BU01"
        protectionMode="hide"
        (click)="delete()">
  Delete Record
</button>
```

## Components

### 1. Lock Status Indicator

Shows visual feedback about lock status:

```html
<tip-lock-status-indicator
  [config]="{
    recordId: '12345',
    moduleCode: 'NC',
    businessUnit: 'BU01',
    position: 'top-right',
    showDetails: true,
    showTimestamp: true,
    compact: false
  }"
  [userData]="currentUser">
</tip-lock-status-indicator>
```

**Configuration Options:**
- `position`: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline'
- `showDetails`: Display detailed lock information
- `showTimestamp`: Show when the lock was acquired
- `compact`: Use compact display mode

### 2. Conflict Resolution Modal

Automatically shown when conflicts are detected:

```typescript
// Handle conflict resolution in your component
handleConflictResolution(resolution: ConflictResolutionEvent) {
  switch (resolution.resolution) {
    case 'refresh':
      this.refreshData();
      break;
    case 'override':
      this.forceSave();
      break;
    case 'readonly':
      this.setReadOnlyMode();
      break;
    case 'cancel':
      this.cancelOperation();
      break;
  }
}
```

### 3. Warning Dialogs

For non-critical conflicts:

```html
<tip-lock-warning-dialog
  [isVisible]="showWarning"
  [config]="{
    type: 'concurrent_editing',
    allowProceed: true,
    allowCancel: true,
    showDontShowAgain: true,
    autoCloseDelay: 10
  }"
  (onResult)="handleWarningResult($event)"
  (onClose)="showWarning = false">
</tip-lock-warning-dialog>
```

### 4. Admin Dashboard

For system administrators:

```html
<tip-lock-admin-dashboard></tip-lock-admin-dashboard>
```

Features:
- View all active locks
- Release locks forcibly
- Monitor lock usage statistics
- Export lock data
- Filter and search locks

### 5. Lock History & Audit Trail

Track lock usage over time:

```html
<tip-lock-history-audit
  [recordId]="'12345'"
  moduleCode="NC"
  [businessUnit]="'BU01'"
  [showFilters]="true"
  [autoRefresh]="true"
  [refreshInterval]="30000">
</tip-lock-history-audit>
```

### 6. User Preferences

Allow users to customize lock behavior:

```html
<tip-lock-user-preferences
  [preferences]="userPreferences"
  [isVisible]="showPreferences"
  [showAsModal]="true"
  (onSave)="savePreferences($event)"
  (onCancel)="showPreferences = false">
</tip-lock-user-preferences>
```

## Directives

### 1. Lock Manager Directive

The primary directive for form-level lock management:

```html
<div tipLockManager 
     recordId="{{record.id}}" 
     moduleCode="NC" 
     businessUnit="{{record.bu}}"
     [userData]="currentUser"
     [autoAcquireLock]="true"
     [showLockIndicator]="true"
     [lockIndicatorConfig]="{position: 'top-left', compact: true}">
```

**Attributes:**
- `recordId` (required): Unique identifier for the record
- `moduleCode` (required): Module code (NC, CA, CH, etc.)
- `businessUnit` (required): Business unit identifier
- `userData`: Current user information
- `autoAcquireLock`: Automatically acquire lock on initialization
- `showLockIndicator`: Display lock status indicator
- `lockIndicatorConfig`: Configuration for the lock indicator

**Events:**
- `tipLockRefreshRequested`: Emitted when data refresh is needed

### 2. Lock Protection Directive

For individual form element protection:

```html
<input tipLockProtected 
       recordId="{{record.id}}" 
       moduleCode="NC" 
       businessUnit="{{record.bu}}"
       protectionMode="disable"
       [showLockTooltip]="true">
```

**Protection Modes:**
- `disable`: Disable the element when locked by others
- `readonly`: Make element read-only when locked by others
- `hide`: Hide the element when locked by others

## Services

### RecordLockWebSocketService

Main service for lock management:

```typescript
constructor(private lockService: RecordLockWebSocketService) {}

// Acquire a lock
this.lockService.acquireLock(recordId, moduleCode, businessUnit);

// Release a lock
this.lockService.releaseLock(recordId, moduleCode, businessUnit);

// Check lock status
const isLocked = this.lockService.isRecordLocked(recordId, moduleCode, businessUnit);
const isLockedByCurrentUser = this.lockService.isRecordLockedByCurrentUser(recordId, moduleCode, businessUnit);

// Subscribe to lock status updates
this.lockService.lockStatus$.subscribe(lockMap => {
  // Handle lock status changes
});

// Subscribe to conflicts
this.lockService.lockConflicts$.subscribe(conflict => {
  // Handle conflicts
});
```

## Styling

### CSS Classes

The system provides several CSS classes for styling:

```scss
// Form-level protection
.tip-lock-readonly {
  // Applied to forms locked by others
}

// Element-level protection
.tip-lock-protected {
  // Base class for protected elements
}

.tip-lock-protected-disabled {
  // Elements disabled due to lock
}

.tip-lock-protected-readonly {
  // Elements made read-only due to lock
}

.tip-lock-protected-hidden {
  // Elements hidden due to lock
}

// Allow certain elements to remain active
.tip-lock-allowed {
  // Elements that remain active even when form is locked
}
```

### Custom Styling

You can customize the appearance by overriding the CSS:

```scss
.tip-lock-indicator {
  // Customize lock indicator appearance
  
  &--locked-by-user {
    background: rgba(40, 167, 69, 0.1);
    border-color: #28a745;
  }
  
  &--locked-by-other {
    background: rgba(220, 53, 69, 0.1);
    border-color: #dc3545;
  }
}
```

## Integration Examples

### 1. Nonconformance (NC) Forms

```typescript
@Component({
  selector: 'app-nonconformance',
  template: `
    <div tipLockManager 
         [recordId]="ncRecord.ncsn?.toString()" 
         moduleCode="NC" 
         [businessUnit]="ncRecord.businessUnit"
         [userData]="userData"
         (tipLockRefreshRequested)="refreshNCData()">
      
      <!-- NC form fields -->
      <input [(ngModel)]="ncRecord.ncNumber">
      <textarea [(ngModel)]="ncRecord.description"></textarea>
      
      <!-- Form actions -->
      <button (click)="save()" [disabled]="!canSave()">Save</button>
      <button class="tip-lock-allowed" (click)="cancel()">Cancel</button>
    </div>
  `
})
export class NonconformanceComponent {
  ncRecord: any = {};
  userData: UserData;
  
  canSave(): boolean {
    return this.lockService.isRecordLockedByCurrentUser(
      this.ncRecord.ncsn?.toString(), 'NC', this.ncRecord.businessUnit
    ) || !this.lockService.isRecordLocked(
      this.ncRecord.ncsn?.toString(), 'NC', this.ncRecord.businessUnit
    );
  }
}
```

### 2. Manual Lock Management

```typescript
export class ManualLockComponent {
  constructor(private lockService: RecordLockWebSocketService) {}
  
  acquireLock() {
    this.lockService.acquireLock(this.recordId, this.moduleCode, this.businessUnit);
  }
  
  releaseLock() {
    this.lockService.releaseLock(this.recordId, this.moduleCode, this.businessUnit);
  }
  
  checkLockStatus() {
    const status = this.lockService.getLockStatus(this.recordId, this.moduleCode, this.businessUnit);
    console.log('Lock status:', status);
  }
}
```

## Best Practices

### 1. Form Design
- Use `tip-lock-allowed` class for buttons that should remain active (Cancel, Help)
- Provide clear feedback when forms are locked
- Consider user experience when choosing protection modes

### 2. Error Handling
- Always check lock status before saving
- Provide meaningful error messages
- Handle WebSocket connection failures gracefully

### 3. Performance
- Use auto-refresh intervals wisely (don't set too low)
- Release locks when navigating away from forms
- Monitor lock usage to prevent resource leaks

### 4. Security
- Validate lock permissions on the server side
- Don't rely solely on client-side lock protection
- Audit lock usage for security analysis

## Troubleshooting

### Common Issues

1. **Lock indicators not showing**
   - Check WebSocket connection status
   - Verify recordId, moduleCode, and businessUnit are set correctly
   - Ensure user data is provided

2. **Forms not getting protected**
   - Verify the lock manager directive is applied correctly
   - Check that the lock service is properly initialized
   - Ensure CSS classes are loaded

3. **Conflicts not detected**
   - Check WebSocket server configuration
   - Verify Redis pub/sub setup
   - Test with multiple browser sessions

4. **Performance issues**
   - Reduce auto-refresh frequency
   - Check WebSocket message volume
   - Monitor browser memory usage

### Debug Mode

Enable debug logging:

```typescript
// In your component
constructor(private lockService: RecordLockWebSocketService) {
  // Enable debug mode (in development)
  if (!environment.production) {
    this.lockService.lockStatus$.subscribe(locks => {
      console.log('Lock status update:', locks);
    });
  }
}
```

## Migration Guide

### From Existing Lock System

If you have an existing lock system:

1. **Identify Current Lock Points**: Find where locks are currently managed
2. **Replace with Directives**: Use `tipLockManager` and `tipLockProtected`
3. **Update CSS**: Include new lock protection styles
4. **Test Thoroughly**: Verify all lock scenarios work correctly
5. **Update Documentation**: Document the new system for your team

### Server-Side Integration

Ensure your server supports:
- WebSocket connections for real-time updates
- Redis pub/sub for multi-server environments
- Lock status APIs
- Audit logging

## API Reference

See the TypeScript interfaces and services for detailed API documentation:
- `RecordLockWebSocketService`
- `LockStatusUpdate`
- `LockConflictInfo`
- `LockIndicatorConfig`
- `WarningDialogConfig`
- `LockUserPreferences`