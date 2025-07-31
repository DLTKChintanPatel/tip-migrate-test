import { Component, OnInit, OnDestroy } from '@angular/core';
import { LockStateHelperService } from '../../common/lockStateService/lockStateHelper.service';

/**
 * Sample component demonstrating how to integrate lock management
 * into existing TIP components like nonconformance, correctiveAction, etc.
 */
@Component({
    selector: 'app-sample-lock-integration',
    template: `
        <div class="record-container">
            <!-- Lock Status Indicator -->
            <app-lock-status-indicator 
                [recordId]="recordId" 
                [recordType]="recordType"
                position="top-right">
            </app-lock-status-indicator>
            
            <!-- Your existing form content -->
            <form (ngSubmit)="onSave()" #recordForm="ngForm">
                <div class="form-group">
                    <label>Sample Field:</label>
                    <input type="text" 
                           class="form-control" 
                           [(ngModel)]="sampleData"
                           name="sampleData"
                           [disabled]="!canEdit">
                </div>
                
                <button type="submit" 
                        class="btn btn-primary" 
                        [disabled]="!canEdit || saving">
                    {{ saving ? 'Saving...' : 'Save' }}
                </button>
            </form>
            
            <!-- Lock Conflict and Refresh Dialogs -->
            <app-lock-conflict-dialog></app-lock-conflict-dialog>
            <app-refresh-prompt-dialog></app-refresh-prompt-dialog>
        </div>
    `
})
export class SampleLockIntegrationComponent implements OnInit, OnDestroy {
    recordId = 'NC001';
    recordType = 'NonConformance';
    sampleData = '';
    canEdit = false;
    saving = false;

    constructor(private lockHelper: LockStateHelperService) {}

    async ngOnInit(): Promise<void> {
        // Setup event listeners for lock-related events
        this.lockHelper.setupEventListeners(this);
        
        // Auto-acquire lock when component loads
        await this.acquireLockForEditing();
        
        // Check if we can edit
        this.updateEditability();
    }

    private async acquireLockForEditing(): Promise<void> {
        try {
            const lockAcquired = await this.lockHelper.autoAcquireLock(this.recordId, this.recordType);
            if (lockAcquired) {
                console.log('Lock acquired successfully');
            } else {
                console.log('Failed to acquire lock - record may be locked by another user');
            }
        } catch (error) {
            console.error('Error acquiring lock:', error);
        }
    }

    private updateEditability(): void {
        this.canEdit = this.lockHelper.canEditRecord(this.recordId, this.recordType);
    }

    async onSave(): Promise<void> {
        if (!this.canEdit) {
            alert('Cannot save - record is locked by another user');
            return;
        }

        this.saving = true;

        try {
            // Validate before save to check for conflicts
            const canSave = await this.lockHelper.validateBeforeSave(this.recordId, this.recordType);
            
            if (!canSave) {
                alert('Cannot save - record has been modified by another user. Please refresh and try again.');
                this.saving = false;
                return;
            }

            // Simulate save operation
            await this.simulateSave();
            
            console.log('Record saved successfully');
            
        } catch (error) {
            console.error('Save failed:', error);
            alert('Save failed: ' + error.message);
        } finally {
            this.saving = false;
        }
    }

    private simulateSave(): Promise<void> {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 1000);
        });
    }

    // Event handlers for lock-related events
    onRefreshRequested(detail: any): void {
        if (detail.recordId === this.recordId && detail.recordType === this.recordType) {
            console.log('Refresh requested for this record');
            this.refreshData();
        }
    }

    onConflictRefresh(detail: any): void {
        if (detail.recordId === this.recordId && detail.recordType === this.recordType) {
            console.log('Conflict refresh for this record');
            this.refreshData();
        }
    }

    onConflictDiscard(detail: any): void {
        if (detail.recordId === this.recordId && detail.recordType === this.recordType) {
            console.log('Discard changes for this record');
            this.discardChanges();
        }
    }

    private refreshData(): void {
        // Implement data refresh logic
        console.log('Refreshing data...');
        // Example: reload data from server
        // this.dataService.getRecord(this.recordId).subscribe(data => {
        //     this.sampleData = data.sampleField;
        //     this.updateEditability();
        // });
    }

    private discardChanges(): void {
        // Implement discard changes logic
        console.log('Discarding changes...');
        this.sampleData = '';
        this.updateEditability();
    }

    ngOnDestroy(): void {
        // Auto-release lock when component is destroyed
        this.lockHelper.autoReleaseLock(this.recordId, this.recordType);
        
        // Cleanup event listeners
        this.lockHelper.cleanupEventListeners();
    }
}