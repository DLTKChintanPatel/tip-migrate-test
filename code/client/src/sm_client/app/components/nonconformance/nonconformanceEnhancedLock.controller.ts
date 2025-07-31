import lodash from "lodash";
import { Injectable } from '@angular/core';
import { Subscription, firstValueFrom } from 'rxjs';
import NonconformanceCommonController from './nonconformanceCommon.controller';
import { NcFormLockManagerService, FormLockState, FormLockEvent } from './ncFormLockManager.service';
import { NotificationService } from '../../common/notification/notification.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import NonconformanceService from './nonconformance.service';
import NonconformanceDomain from './nonconformance.domain';
import { Nonconform } from '../../common/dataservice/domain/nonconform.model';

@Injectable()
export class NonconformanceEnhancedLockController extends NonconformanceCommonController {
    
    private lockManagerSubscriptions: Subscription[] = [];
    private formLockAcquired: boolean = false;
    private lockStateCache: FormLockState | null = null;
    private pendingSaveOperations: Array<() => Promise<void>> = [];
    
    constructor(
        nonconformanceService: NonconformanceService,
        tipSharedService: TipSharedService,
        domain: NonconformanceDomain,
        private lockManager: NcFormLockManagerService,
        private notificationService: NotificationService
    ) {
        super(nonconformanceService, tipSharedService, domain);
        this.initializeLockIntegration();
    }
    
    private initializeLockIntegration(): void {
        // Subscribe to lock state changes
        const lockStateSub = this.lockManager.lockState$.subscribe(state => {
            this.onLockStateChanged(state);
        });
        
        // Subscribe to lock events
        const lockEventSub = this.lockManager.lockEvents$.subscribe(event => {
            this.onLockEventReceived(event);
        });
        
        this.lockManagerSubscriptions.push(lockStateSub, lockEventSub);
    }
    
    private onLockStateChanged(state: FormLockState): void {
        this.lockStateCache = state;
        this.formLockAcquired = state.canEdit;
        
        // Update domain lock status
        this.domain.lockedNcsn = state.ncsn || 0;
        this.domain.lockedByOther = state.isLocked && !state.canEdit;
        this.domain.recordLockStatusMessage = state.lockMessage || '';
        
        // Update UI read-only state based on lock status
        this.updateFormReadOnlyState(!state.canEdit);
        
        // Process any pending save operations if lock is acquired
        if (state.canEdit && this.pendingSaveOperations.length > 0) {
            this.processPendingSaveOperations();
        }
    }
    
    private onLockEventReceived(event: FormLockEvent): void {
        switch (event.type) {
            case 'ACQUIRED':
                this.onLockAcquired(event);
                break;
                
            case 'RELEASED':
                this.onLockReleased(event);
                break;
                
            case 'CONFLICT':
                this.onLockConflict(event);
                break;
                
            case 'REFRESH_REQUIRED':
                this.onRefreshRequired(event);
                break;
                
            case 'EXPIRED':
                this.onLockExpired(event);
                break;
        }
    }
    
    private onLockAcquired(event: FormLockEvent): void {
        console.log('NC Form lock acquired:', event);
        this.domain.isNcUpdating = true;
    }
    
    private onLockReleased(event: FormLockEvent): void {
        console.log('NC Form lock released:', event);
        this.domain.isNcUpdating = false;
        this.formLockAcquired = false;
    }
    
    private onLockConflict(event: FormLockEvent): void {
        console.warn('NC Form lock conflict:', event);
        this.notificationService.showWarning('Form lock conflict detected. Please resolve before saving.');
    }
    
    private onRefreshRequired(event: FormLockEvent): void {
        console.info('NC Form refresh required:', event);
        this.promptUserForRefresh();
    }
    
    private onLockExpired(event: FormLockEvent): void {
        console.warn('NC Form lock expired:', event);
        this.notificationService.showError('Form lock has expired. Please refresh the form.');
    }
    
    /**
     * Enhanced setRecord method with automatic lock acquisition
     */
    async setRecordWithLock(record: any): Promise<void> {
        if (!record || !record.ncsn) return;
        
        try {
            // First set the record using parent method
            super.setRecord(record);
            
            // Then acquire lock for the new record
            await this.acquireFormLockForRecord(record.ncsn);
            
        } catch (error) {
            console.error('Error setting record with lock:', error);
            this.notificationService.showError('Failed to acquire lock for the selected record');
        }
    }
    
    /**
     * Enhanced data modification handler with automatic lock acquisition
     */
    override dataModified(): void {
        if (this.domain.ncRecord?.ncsn) {
            this.acquireFormLockIfNeeded(this.domain.ncRecord.ncsn);
        }
        
        // Call parent implementation
        super.dataModified();
    }
    
    /**
     * Enhanced save operation with lock validation
     */
    override saveNcData(rec: Nonconform, handleValidationErrors?: Function): void {
        // Check if we have proper lock before saving
        if (!this.validateLockForSave()) {
            this.queueSaveOperation(() => this.executeNcSave(rec, handleValidationErrors));
            return;
        }
        
        this.executeNcSave(rec, handleValidationErrors);
    }
    
    private async executeNcSave(rec: Nonconform, handleValidationErrors?: Function): Promise<void> {
        try {
            // Verify lock status before proceeding
            if (rec.ncsn && rec.ncsn > 0) {
                const lockState = await this.lockManager.checkLockStatus(rec.ncsn, this.userData, this.vari);
                
                if (!lockState.canEdit) {
                    this.notificationService.showError('Cannot save: Record is locked by another user');
                    return;
                }
            }
            
            // Proceed with parent save implementation
            super.saveNcData(rec, handleValidationErrors);
            
        } catch (error) {
            console.error('Error during enhanced save:', error);
            if (handleValidationErrors) {
                handleValidationErrors('Save operation failed due to lock conflict');
            }
        }
    }
    
    /**
     * Enhanced unlock method that integrates with form lock manager
     */
    override unlockNc(ncsn: number, cleanup?: boolean, hideLoadPanel?: boolean): void {
        // Release lock through the lock manager
        if (ncsn > 0) {
            this.lockManager.releaseFormLock(this.userData);
        }
        
        // Call parent implementation for backward compatibility
        super.unlockNc(ncsn, cleanup, hideLoadPanel);
    }
    
    /**
     * Acquire form lock for a specific record
     */
    private async acquireFormLockForRecord(ncsn: number): Promise<void> {
        if (!ncsn || ncsn === 0) return;
        
        try {
            await this.lockManager.acquireFormLock(ncsn, this.userData, this.vari);
        } catch (error) {
            console.error('Failed to acquire form lock:', error);
            throw error;
        }
    }
    
    /**
     * Acquire form lock if not already acquired
     */
    private async acquireFormLockIfNeeded(ncsn: number): Promise<void> {
        if (this.lockStateCache?.ncsn === ncsn && this.lockStateCache?.canEdit) {
            return; // Already have lock for this record
        }
        
        await this.acquireFormLockForRecord(ncsn);
    }
    
    /**
     * Validate if we have proper lock for save operation
     */
    private validateLockForSave(): boolean {
        if (!this.lockStateCache) return false;
        
        return this.lockStateCache.canEdit && this.formLockAcquired;
    }
    
    /**
     * Queue save operation for later execution when lock is acquired
     */
    private queueSaveOperation(saveOperation: () => Promise<void>): void {
        this.pendingSaveOperations.push(saveOperation);
        this.notificationService.showInfo('Save operation queued. Acquiring lock...');
        
        // Try to acquire lock for current record
        if (this.domain.ncRecord?.ncsn) {
            this.acquireFormLockIfNeeded(this.domain.ncRecord.ncsn);
        }
    }
    
    /**
     * Process all pending save operations
     */
    private async processPendingSaveOperations(): Promise<void> {
        const operations = [...this.pendingSaveOperations];
        this.pendingSaveOperations = [];
        
        for (const operation of operations) {
            try {
                await operation();
            } catch (error) {
                console.error('Error processing pending save operation:', error);
            }
        }
    }
    
    /**
     * Update form read-only state
     */
    private updateFormReadOnlyState(isReadOnly: boolean): void {
        // Update custom elements read-only state
        this.setCustomElementsReadOnlyLogic(isReadOnly);
        
        // Update domain flags
        this.domain.userHasEditAccess = !isReadOnly;
        
        // Trigger UI updates
        this.domain.dispatchEvent('FORM_READONLY_STATE_CHANGED', { isReadOnly });
    }
    
    /**
     * Prompt user for form refresh when changes are detected
     */
    private promptUserForRefresh(): void {
        this.tipSharedService.messageDialogBoxService.show(
            'FORM_DATA_OUTDATED_REFRESH_REQUIRED',
            'YESNO'
        ).then(response => {
            if (response === 'YES') {
                this.refreshSelectedRecord();
            }
        });
    }
    
    /**
     * Enhanced record refresh that maintains lock state
     */
    refreshSelectedRecord(): void {
        const currentNcsn = this.domain.ncRecord?.ncsn;
        
        // Call parent refresh
        super.refreshSelectedRecord();
        
        // Re-acquire lock if we had one
        if (currentNcsn && this.formLockAcquired) {
            this.acquireFormLockIfNeeded(currentNcsn);
        }
    }
    
    /**
     * Force refresh form data
     */
    public async forceRefreshFormData(): Promise<void> {
        const currentRecord = this.domain.getSelectedListRow();
        if (currentRecord) {
            // Release current lock
            await this.lockManager.releaseFormLock(this.userData);
            
            // Refresh the record
            this.refreshSelectedRecord();
            
            // Re-acquire lock
            await this.acquireFormLockForRecord(currentRecord.ncsn);
        }
    }
    
    /**
     * Get current lock state
     */
    public getCurrentLockState(): FormLockState | null {
        return this.lockStateCache;
    }
    
    /**
     * Check if form can be saved
     */
    public canSaveForm(): boolean {
        return this.validateLockForSave();
    }
    
    /**
     * Cleanup when controller is destroyed
     */
    public cleanup(): void {
        // Unsubscribe from lock manager
        this.lockManagerSubscriptions.forEach(sub => sub.unsubscribe());
        
        // Release any locks
        this.lockManager.releaseFormLock(this.userData);
        
        // Clear pending operations
        this.pendingSaveOperations = [];
    }
}