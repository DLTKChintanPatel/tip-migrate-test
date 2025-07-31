# Angular Lock State Management System

## Overview

This system provides real-time lock state management and user conflict prevention for TIP Angular applications. It prevents data loss when multiple users are working on the same records simultaneously.

## Features

- **Real-time Lock Status Indicators**: Visual indicators showing lock status
- **Automatic Conflict Detection**: Detects when multiple users access the same record
- **Refresh Prompts**: Automatic prompts when data has been updated by other users
- **WebSocket Integration**: Uses existing NotificationService for real-time updates
- **Easy Integration**: Simple APIs for existing components

## Components

### 1. LockStateService
Core service managing lock state via WebSocket connections.

**Key Methods:**
- `acquireLock(recordId, recordType)`: Acquire lock for a record
- `releaseLock(recordId, recordType)`: Release lock for a record
- `validateBeforeSave(recordId, recordType)`: Validate before saving
- `isRecordLocked(recordId, recordType)`: Check if record is locked
- `canEditRecord(recordId, recordType)`: Check if current user can edit

### 2. LockStatusIndicatorComponent
Visual component showing lock status.

**Usage:**
```html
<app-lock-status-indicator 
    [recordId]="'NC001'" 
    [recordType]="'NonConformance'"
    [showDetails]="true"
    position="top-right">
</app-lock-status-indicator>
```

**Properties:**
- `recordId`: Unique identifier for the record
- `recordType`: Type of record (e.g., 'NonConformance', 'CorrectiveAction')
- `showDetails`: Show detailed tooltip (default: true)
- `position`: Position of indicator ('top-right', 'top-left', 'bottom-right', 'bottom-left')

### 3. LockConflictDialogComponent
Modal dialog for handling lock conflicts.

**Features:**
- Automatically appears when conflicts are detected
- Provides options to refresh, discard, or retry
- Customized messages based on conflict type

### 4. RefreshPromptDialogComponent
Modal dialog prompting users to refresh when data changes.

**Features:**
- Auto-refresh countdown (30 seconds)
- Option to refresh immediately or continue without refresh
- Prevents accidental data overwrites

### 5. LockStateHelperService
Helper service for easy integration with existing components.

**Key Methods:**
- `autoAcquireLock()`: Automatically acquire lock when component loads
- `autoReleaseLock()`: Automatically release lock when component unloads
- `canEditRecord()`: Check if record can be edited by current user
- `setupEventListeners()`: Setup event listeners for lock events

## Integration Guide

### Step 1: Import the Lock Management Module

Add to your component module:

```typescript
import { LockManagementModule } from '../lockManagement/lockManagement.module';

@NgModule({
    imports: [
        // ... other imports
        LockManagementModule
    ],
    // ...
})
export class YourComponentModule { }
```

### Step 2: Add Lock Components to Your Template

```html
<div class="record-container">
    <!-- Add lock status indicator -->
    <app-lock-status-indicator 
        [recordId]="recordId" 
        [recordType]="recordType">
    </app-lock-status-indicator>
    
    <!-- Your existing form -->
    <form (ngSubmit)="onSave()">
        <!-- form fields -->
        <button type="submit" [disabled]="!canEdit">Save</button>
    </form>
    
    <!-- Add conflict and refresh dialogs -->
    <app-lock-conflict-dialog></app-lock-conflict-dialog>
    <app-refresh-prompt-dialog></app-refresh-prompt-dialog>
</div>
```

### Step 3: Update Your Component

```typescript
import { LockStateHelperService } from '../../common/lockStateService/lockStateHelper.service';

export class YourComponent implements OnInit, OnDestroy {
    recordId = 'your-record-id';
    recordType = 'YourRecordType';
    canEdit = false;

    constructor(private lockHelper: LockStateHelperService) {}

    async ngOnInit(): Promise<void> {
        // Setup event listeners
        this.lockHelper.setupEventListeners(this);
        
        // Auto-acquire lock
        await this.lockHelper.autoAcquireLock(this.recordId, this.recordType);
        
        // Update editability
        this.canEdit = this.lockHelper.canEditRecord(this.recordId, this.recordType);
    }

    async onSave(): Promise<void> {
        // Validate before save
        const canSave = await this.lockHelper.validateBeforeSave(this.recordId, this.recordType);
        if (!canSave) {
            return; // Conflict dialog will handle this
        }
        
        // Proceed with save
        // ... your save logic
    }

    // Event handlers for lock events
    onRefreshRequested(detail: any): void {
        if (detail.recordId === this.recordId) {
            this.refreshData();
        }
    }

    onConflictRefresh(detail: any): void {
        if (detail.recordId === this.recordId) {
            this.refreshData();
        }
    }

    onConflictDiscard(detail: any): void {
        if (detail.recordId === this.recordId) {
            this.discardChanges();
        }
    }

    ngOnDestroy(): void {
        // Auto-release lock
        this.lockHelper.autoReleaseLock(this.recordId, this.recordType);
        this.lockHelper.cleanupEventListeners();
    }
}
```

### Step 4: Add CSS Styles

Include the lock management CSS:

```typescript
// In your component
@Component({
    selector: 'your-component',
    templateUrl: './your-component.html',
    styleUrls: ['../lockManagement/lockManagement.css']
})
```

## WebSocket Message Format

The system communicates via WebSocket messages on the `lock_record` channel:

### Outgoing Messages (Client to Server):
```json
{
    "action": "ACQUIRE_LOCK" | "RELEASE_LOCK" | "VALIDATE_BEFORE_SAVE" | "CLEANUP_SESSION_LOCKS",
    "recordId": "string",
    "recordType": "string", 
    "userId": "string",
    "sessionId": "string",
    "timestamp": "ISO string"
}
```

### Incoming Messages (Server to Client):
```json
{
    "action": "RECORD_LOCKED" | "RECORD_UNLOCKED" | "LOCK_CONFLICT" | "REFRESH_REQUIRED",
    "recordId": "string",
    "recordType": "string",
    "userId": "string",
    "userName": "string",
    "lockedAt": "ISO string",
    "sessionId": "string",
    "conflictType": "LOCK_EXISTS" | "VERSION_CONFLICT" | "SAVE_CONFLICT"
}
```

## Configuration

The system uses the existing `NotificationService` configuration. No additional configuration is required.

## Error Handling

- Lock acquisition timeouts: 5 seconds
- Save validation timeouts: 3 seconds
- Auto-cleanup on page unload
- Graceful degradation when WebSocket is unavailable

## Best Practices

1. **Always use LockStateHelperService** for component integration
2. **Acquire locks early** when user starts editing
3. **Release locks promptly** when done editing
4. **Validate before save** to prevent conflicts
5. **Handle refresh events** to keep data current
6. **Test with multiple users** to ensure proper behavior

## Troubleshooting

### Common Issues:

1. **Locks not releasing**: Check ngOnDestroy implementation
2. **Conflicts not detected**: Verify WebSocket connection
3. **UI not updating**: Check component subscription cleanup
4. **Performance issues**: Consider debouncing lock operations

### Debug Information:

Check browser console for lock-related messages:
- Lock acquisition/release logs
- WebSocket connection status
- Conflict detection events