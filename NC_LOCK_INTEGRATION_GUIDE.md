# NC Form Lock Integration Guide

## Overview
This guide provides comprehensive instructions for integrating enhanced lock management into the existing NC form workflow. The implementation addresses the specific scenario where multiple users can overwrite each other's changes by providing robust conflict detection and resolution mechanisms.

## Problem Statement
The original issue: Multiple users working on the same NC simultaneously can overwrite each other's changes, specifically:
- User 1 opens NC and enters Identification info, saves to advance to Discrepancy
- User 2 opens the same NC in Discrepancy phase and enters data, saves
- User 1 exits and saves, completely wiping out User 2's updates

## Solution Components

### 1. Enhanced Lock Conflict Modal (`ncLockConflictModal/`)
**Location**: `code/client/src/sm_client/app/components/nonconformance/ncLockConflictModal/`

**Features**:
- Real-time conflict detection and resolution UI
- Options to refresh data, override locks, or cancel operations
- Different conflict types: locked by other user, same user different session, data changed
- Built-in help text and confirmation dialogs

**Integration**: Include the modal HTML in the main nonconformance.html template and initialize the controller.

### 2. Session Manager Service (`services/ncSessionManager.service.ts`)
**Purpose**: Manages multi-tab scenarios and cross-session conflicts

**Key Features**:
- Tracks active sessions across browser tabs using localStorage
- Detects when multiple tabs have the same NC open
- Provides real-time conflict detection through cross-tab communication
- Automatic cleanup of stale sessions
- Heartbeat mechanism to track active sessions

**Integration**: Inject as a service into NC components.

### 3. Lock Integration Service (`services/ncLockIntegration.service.ts`)
**Purpose**: Central service coordinating all enhanced lock functionality

**Key Features**:
- Enhanced lock acquisition with conflict detection
- Save validation with multi-user conflict checking
- Form state management with lock integration
- Phase transition validation
- Graceful degradation when lock services are unavailable

**Integration**: Inject into NonconformanceCommonController and related components.

### 4. Controller Enhancements (`extensions/ncLockEnhancements.ts`)
**Purpose**: Enhanced methods to be integrated with existing NonconformanceCommonController

**Key Methods**:
- `enhancedDataModified()`: Better lock acquisition on form changes
- `enhancedSaveData()`: Save validation with conflict detection
- `enhancedNavigateToPage()`: Phase transition validation
- `enhancedOnDestroy()`: Proper cleanup on component destruction
- `enhancedCheckRecordLockStatus()`: Real-time lock status updates

### 5. Enhanced Messages (`resources/ncLockMessages.ts`)
**Purpose**: Comprehensive set of user-friendly messages for lock scenarios

**Categories**:
- Lock conflict messages
- Resolution options and help text
- Error and warning messages
- Multi-tab session messages
- Phase transition messages
- Graceful degradation messages

## Implementation Steps

### Step 1: Service Integration
1. Add the new services to the Angular module dependencies
2. Inject `NcLockIntegrationService` and `NcSessionManager` into `NonconformanceCommonController`
3. Initialize services in the controller's `onInit()` method

```typescript
// In NonconformanceCommonController
constructor(
    // ... existing parameters
    public ncLockIntegration: NcLockIntegrationService,
    public ncSessionManager: NcSessionManager
) {
    // ... existing constructor logic
}

onInit() {
    super.onInit();
    // ... existing init logic
    
    // Initialize enhanced lock management
    this.initializeEnhancedLockManagement();
}

private initializeEnhancedLockManagement(): void {
    // Subscribe to lock conflicts
    this.ncLockIntegration.formState$.subscribe(formState => {
        // Handle form state changes
    });
    
    this.ncLockIntegration.lockStatus$.subscribe(lockStatus => {
        // Handle lock status updates
    });
}
```

### Step 2: Method Replacements
Replace existing methods with enhanced versions:

```typescript
// Replace existing dataModified method
dataModified(): void {
    NcLockEnhancements.enhancedDataModified(this, this.ncLockIntegration);
}

// Replace existing saveData method
async saveData(): Promise<boolean> {
    return await NcLockEnhancements.enhancedSaveData(
        this, 
        this.ncLockIntegration, 
        () => this.originalSaveData() // Call original save logic
    );
}

// Replace existing navigateToPage method
async navigateToPage(pageName: string, params?: any, reloadPage?: boolean): Promise<void> {
    const canNavigate = await NcLockEnhancements.enhancedNavigateToPage(
        this, 
        this.ncLockIntegration, 
        pageName, 
        params, 
        reloadPage
    );
    
    if (!canNavigate) {
        return; // Navigation blocked due to conflicts
    }
}

// Enhanced saveOrCancelData
saveOrCancelData(): boolean {
    return NcLockEnhancements.enhancedSaveOrCancelData(this, this.ncLockIntegration);
}
```

### Step 3: UI Integration
1. Add the lock conflict modal to `nonconformance.html`:

```html
<!-- Add this before the closing </div> of the main container -->
<div ng-include="'app/components/nonconformance/ncLockConflictModal/ncLockConflictModal.html'"></div>
```

2. Enhance existing save button with better validation:

```html
<!-- Enhanced save button -->
<button id='saveBtn' 
    *ngIf="domain.userHasEditAccess"
    class="btn" title="Save" 
    [disabled]="!saveOrCancelData() || domain.lockedByOther" 
    (click)="saveData()">
    <i class="glyphicon glyphicon-ok noMargin"></i>
</button>
```

### Step 4: Event Handling
Add event listeners for form field changes:

```typescript
// In form input handlers
onFieldChange(fieldName: string, newValue: any): void {
    NcLockEnhancements.enhancedOnFieldChange(this, this.ncLockIntegration, fieldName, newValue);
    // ... existing field change logic
}
```

### Step 5: Component Destruction
Enhance the destruction handler:

```typescript
onDestroy() {
    NcLockEnhancements.enhancedOnDestroy(this, this.ncLockIntegration, this.ncSessionManager);
    super.onDestroy();
}
```

## Configuration Options

### Lock Service Configuration
```typescript
// In app configuration
const lockConfig = {
    heartbeatInterval: 30000, // 30 seconds
    lockTimeout: 300000, // 5 minutes
    enableMultiTabDetection: true,
    enableGracefulDegradation: true,
    conflictResolutionMode: 'interactive' // or 'automatic'
};
```

### Message Localization
Add the enhanced messages to your localization files:

```typescript
// In your language resource files
import { NcLockMessages } from './components/nonconformance/resources/ncLockMessages';

// Merge with existing messages
const enhancedMessages = {
    ...existingMessages,
    ...NcLockMessages
};
```

## Testing Scenarios

### Scenario 1: Basic Lock Conflict
1. User A opens NC 12345 in Identification phase
2. User B opens the same NC
3. Verify User B sees lock conflict modal with appropriate options

### Scenario 2: Same User Multiple Tabs
1. Open NC 12345 in two browser tabs
2. Make changes in Tab 1
3. Try to make changes in Tab 2
4. Verify conflict detection and resolution options

### Scenario 3: Data Change Conflict
1. User A opens NC 12345, makes changes but doesn't save
2. User B opens same NC, makes different changes, saves
3. User A tries to save
4. Verify data change conflict detection and resolution

### Scenario 4: Phase Transition Conflicts
1. User A has NC open in Identification phase
2. User B moves the same NC to Discrepancy phase
3. User A tries to navigate to Discrepancy
4. Verify phase transition validation

### Scenario 5: Service Degradation
1. Simulate lock service unavailability
2. Verify graceful degradation to read-only mode
3. Verify appropriate user messaging

## Troubleshooting

### Common Issues

1. **Modal not showing**: Check if ncLockConflictModal.html is properly included
2. **Cross-tab communication not working**: Verify localStorage permissions
3. **Lock status not updating**: Check service injection and subscription setup
4. **Phase transitions blocked**: Verify validatePhaseTransition logic

### Debug Information
Enable debug logging:

```typescript
// In development mode
if (environment.production === false) {
    console.log('NC Lock Debug Mode Enabled');
    // Additional debug logging
}
```

## Performance Considerations

1. **Heartbeat Frequency**: Default 30 seconds balances responsiveness with performance
2. **Session Storage**: Cleanup is automatic but can be tuned based on usage patterns
3. **Conflict Detection**: Optimized to check only when necessary (save, navigate, etc.)
4. **Service Calls**: Batched where possible to reduce server load

## Security Considerations

1. **Lock Override Permissions**: Controlled by user security groups
2. **Session Validation**: All session operations validate user authentication
3. **Data Integrity**: Conflict resolution preserves data integrity
4. **Audit Trail**: All lock operations are logged for audit purposes

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## API Dependencies

The enhanced lock system requires these existing APIs:
- `NonconformanceService.nonconformanceLock()`
- `NonconformanceService.unlockNc()`
- `NonconformanceService.recordLockStatus()`
- `NonconformanceService.updateRecordLockWithNewSession()`
- `NonconformanceService.getNcRecord()`

## Future Enhancements

1. **Real-time Notifications**: WebSocket integration for instant conflict notifications
2. **Collaborative Editing**: Show other users' cursors and changes in real-time
3. **Conflict Visualization**: Visual diff tools for comparing conflicting changes
4. **Advanced Analytics**: Lock usage patterns and conflict frequency analysis
5. **Mobile Support**: Enhanced touch-friendly conflict resolution UI

## Support and Maintenance

For support or questions about the enhanced lock integration:
1. Check the troubleshooting section
2. Review console logs for error messages
3. Verify service configuration
4. Contact the development team with specific error details

---

This integration provides a robust solution to the multi-user conflict scenario while maintaining backward compatibility with existing NC form functionality.