# NC Form Integration Lock Agent

## Overview

This enhanced lock integration system provides comprehensive record locking functionality directly integrated into NC form components and workflows. It addresses the critical issue of data overwriting when multiple users access the same NC record simultaneously.

## Problem Solved

**Original Issue**: Multiple users editing the same NC record simultaneously results in data loss when one user's save operation overwrites another user's changes.

**Solution**: Automatic lock acquisition, real-time conflict detection, and user-friendly resolution workflows integrated directly into the NC form experience.

## Architecture

### Core Components

1. **NcFormLockManagerService**: Central lock management with real-time status tracking
2. **NcFormIntegrationLockComponent**: UI component for lock status display and user interaction
3. **NcConflictResolutionComponent**: Modal dialog for resolving lock conflicts
4. **NonconformanceEnhancedLockController**: Enhanced controller with integrated lock management
5. **NcFormExitHandlerService**: Automatic lock release on form exit
6. **NcFormLockValidationUtil**: Save operation validation utilities

### Integration Points

- **Form Load**: Automatic lock acquisition when NC record is loaded
- **Data Modification**: Proactive lock acquisition when user starts editing
- **Save Operations**: Lock validation before any save attempt
- **Form Exit**: Automatic lock release with unsaved changes warning
- **Real-time Updates**: WebSocket notifications for lock status changes

## Usage Examples

### Basic Integration in NC Component

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { NcFormLockManagerService, FormLockState } from './ncFormLockManager.service';
import { NcFormExitHandlerService } from './ncFormExitHandler.service';

@Component({
    selector: 'nonconformance',
    template: `
        <!-- Lock Status Indicator -->
        <nc-form-integration-lock
            [ncsn]="currentNcsn"
            [userData]="userData"
            [vari]="vari"
            [autoAcquireLock]="true"
            [showLockIndicator]="true"
            (lockStateChanged)="onLockStateChanged($event)"
            (lockEventOccurred)="onLockEvent($event)"
            (refreshRequested)="refreshFormData()"
            (saveBlocked)="onSaveBlocked($event)">
        </nc-form-integration-lock>

        <!-- Your existing form content -->
        <div class="nc-form-content">
            <!-- NC form fields here -->
        </div>

        <!-- Conflict Resolution Modal -->
        <nc-conflict-resolution
            [conflictData]="conflictData"
            [showModal]="showConflictModal"
            (resolutionSelected)="handleConflictResolution($event)"
            (modalClosed)="showConflictModal = false">
        </nc-conflict-resolution>
    `
})
export class NonconformanceComponent implements OnInit, OnDestroy {
    currentNcsn: number = 0;
    showConflictModal: boolean = false;
    conflictData: any = null;

    constructor(
        private lockManager: NcFormLockManagerService,
        private exitHandler: NcFormExitHandlerService
    ) {}

    ngOnInit() {
        // Configure exit handler
        this.exitHandler.configureForRecord(this.currentNcsn, this.userData, {
            warnOnUnsavedChanges: true,
            autoReleaseLock: true,
            showExitConfirmation: true
        });
    }

    onLockStateChanged(lockState: FormLockState) {
        console.log('Lock state changed:', lockState);
        // Update UI based on lock state
        this.updateFormReadOnlyState(!lockState.canEdit);
    }

    onLockEvent(event: any) {
        if (event.type === 'CONFLICT') {
            this.showConflictResolution(event);
        }
    }

    onSaveBlocked(message: string) {
        this.showError(message);
    }

    saveData() {
        // Enhanced save with lock validation
        if (this.lockValidation.validateSaveOperation()) {
            // Proceed with save
            super.saveData();
        }
    }
}
```

### Enhanced Controller Usage

```typescript
import { NonconformanceEnhancedLockController } from './nonconformanceEnhancedLock.controller';

export class NonconformanceComponent {
    constructor(
        private enhancedController: NonconformanceEnhancedLockController
    ) {}

    // Set record with automatic lock acquisition
    async selectRecord(record: any) {
        await this.enhancedController.setRecordWithLock(record);
    }

    // Save with lock validation
    saveData() {
        if (this.enhancedController.canSaveForm()) {
            this.enhancedController.saveNcData(this.ncRecord);
        } else {
            this.showLockConflictDialog();
        }
    }

    // Check current lock state
    getLockState() {
        return this.enhancedController.getCurrentLockState();
    }
}
```

### Lock Validation Before Save

```typescript
import { NcFormLockValidationUtil } from '../../utils/ncFormLockValidation.util';

export class SaveHandler {
    constructor(private lockValidator: NcFormLockValidationUtil) {}

    async performSave(ncsn: number, userData: any, vari: any) {
        // Comprehensive save validation
        const validation = await this.lockValidator.validateSaveOperation(
            ncsn, userData, vari, {
                allowOverride: false,
                checkDataFreshness: true,
                warnOnConflict: true
            }
        );

        if (validation.canSave) {
            // Proceed with save
            return this.executeSave();
        } else {
            // Handle conflict
            return this.handleSaveConflict(validation);
        }
    }

    private handleSaveConflict(validation: SaveValidationResult) {
        switch (validation.suggestedAction) {
            case 'ACQUIRE_LOCK':
                return this.promptLockAcquisition();
            case 'REFRESH_DATA':
                return this.promptDataRefresh();
            case 'CONTACT_USER':
                return this.showContactUserDialog(validation.lockState);
            default:
                return this.showGenericError(validation.reason);
        }
    }
}
```

## Configuration Options

### Lock Manager Configuration

```typescript
// Auto-acquire lock on form load
<nc-form-integration-lock
    [autoAcquireLock]="true"
    [showLockIndicator]="true">
</nc-form-integration-lock>

// Manual lock management
<nc-form-integration-lock
    [autoAcquireLock]="false"
    [showLockIndicator]="true">
</nc-form-integration-lock>
```

### Exit Handler Configuration

```typescript
this.exitHandler.configureForRecord(ncsn, userData, {
    warnOnUnsavedChanges: true,    // Show warning for unsaved changes
    autoReleaseLock: true,         // Automatically release locks on exit
    showExitConfirmation: true,    // Show confirmation dialog
    saveBeforeExit: false,         // Attempt save before exit
    customExitMessage: "Custom warning message"
});
```

### Validation Options

```typescript
const validationOptions = {
    allowOverride: false,          // Allow force override of locks
    checkDataFreshness: true,      // Check for data conflicts
    warnOnConflict: true,          // Show conflict warnings
    timeoutMs: 5000               // Validation timeout
};
```

## Lock Status Indicators

The system provides visual indicators for different lock states:

- 🟢 **Unlocked/Editable**: Green lock icon, form is editable
- 🟡 **Session Conflict**: Yellow warning, same user different session
- 🔴 **Locked by Other**: Red lock icon, form is read-only
- ⏰ **Processing**: Spinning icon during lock operations

## Conflict Resolution Workflow

1. **Detection**: System detects lock conflict during save operation
2. **Analysis**: Determines conflict type (lock, data, session, permission)
3. **Options**: Presents user with appropriate resolution options:
   - **Refresh**: Load latest data (recommended)
   - **Override**: Take control and save changes
   - **Save as New**: Create new record with changes
   - **Contact User**: Coordinate with other user
   - **Cancel**: Retry later

4. **Resolution**: Executes selected resolution strategy
5. **Verification**: Confirms successful resolution

## Real-time Features

### WebSocket Integration

- Real-time lock status updates
- Immediate notification when locks are acquired/released
- Automatic UI updates when conflicts are resolved

### Lock Refresh

- Periodic lock status verification (30-second intervals)
- Automatic detection of stale locks
- Proactive conflict prevention

## Error Handling

### Common Scenarios

1. **Network Issues**: Graceful degradation with retry mechanisms
2. **Session Timeout**: Automatic lock release and user notification
3. **Permission Changes**: Dynamic access control updates
4. **System Errors**: Comprehensive error logging and user feedback

### Fallback Mechanisms

- Emergency lock release on page unload
- Automatic lock cleanup after session timeout
- Manual lock override for administrators

## Performance Considerations

### Optimization Features

- Lock state caching to reduce server calls
- Batch validation for multiple records
- Efficient WebSocket message handling
- Debounced lock acquisition for rapid form changes

### Resource Management

- Automatic cleanup of unused subscriptions
- Memory-efficient lock state management
- Optimized network usage for status checks

## Integration Checklist

- [ ] Import `NcFormIntegrationLockModule` in your module
- [ ] Add lock component to your template
- [ ] Configure exit handler in component initialization
- [ ] Update save operations to use enhanced validation
- [ ] Handle lock events and state changes
- [ ] Test conflict resolution workflows
- [ ] Verify real-time lock notifications
- [ ] Test form exit scenarios

## Migration Guide

### From Existing Lock Implementation

1. **Import new module**: Add `NcFormIntegrationLockModule` to imports
2. **Replace controller**: Use `NonconformanceEnhancedLockController`
3. **Add components**: Include lock indicator and conflict resolution components
4. **Update templates**: Add lock status display
5. **Test thoroughly**: Verify all lock scenarios work correctly

### Breaking Changes

- Lock management is now automatic by default
- New lock state structure with additional properties
- Enhanced conflict resolution replaces simple dialogs
- Exit handling requires explicit configuration

## Troubleshooting

### Common Issues

1. **Locks not releasing**: Check exit handler configuration
2. **Conflicts not detected**: Verify WebSocket connection
3. **Performance issues**: Review lock refresh intervals
4. **UI not updating**: Check component event bindings

### Debug Tools

```typescript
// Enable debug logging
console.log('Current lock state:', this.lockManager.getCurrentLockState());
console.log('Exit handler status:', this.exitHandler.isExiting());
console.log('Validation result:', await this.validator.validateSaveOperation(...));
```

## Support and Maintenance

### Monitoring

- Lock acquisition/release metrics
- Conflict resolution success rates
- Performance impact measurements
- User experience feedback

### Updates

The lock integration system is designed to be backward compatible while providing enhanced functionality. Regular updates will include:

- Performance optimizations
- Additional conflict resolution strategies
- Enhanced real-time features
- Improved user experience

---

*This enhanced lock integration system ensures data integrity while providing a seamless user experience for collaborative NC record editing.*