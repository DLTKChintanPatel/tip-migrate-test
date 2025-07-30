import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import NonconformanceService from '../nonconformance.service';
import NonconformanceDomain from '../nonconformance.domain';
import { NcSessionManager, LockConflictEvent } from './ncSessionManager.service';
import { NcLockConflictModalController, LockConflictOptions } from '../ncLockConflictModal/ncLockConflictModal.component';
import { RecordLockStatusDTO } from '../../../common/dataservice/dto/recordLockStatusDTO.model';
import { firstValueFrom } from '../../../utils/observableUtils';
import { generateRecordLockInfoMessage } from '../../../utils/recordLockUtils';

export interface SaveValidationResult {
    canSave: boolean;
    reason?: string;
    conflictType?: string;
    lockStatus?: RecordLockStatusDTO;
}

export interface FormStateInfo {
    isDirty: boolean;
    lastSaved: number;
    originalData: any;
    hasUnsavedChanges: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class NcLockIntegrationService {
    private lockConflictModal: NcLockConflictModalController;
    private formStateSubject = new Subject<FormStateInfo>();
    private lockStatusSubject = new Subject<RecordLockStatusDTO>();
    
    public formState$ = this.formStateSubject.asObservable();
    public lockStatus$ = this.lockStatusSubject.asObservable();

    constructor(
        private tipSharedService: TipSharedService,
        private nonconformanceService: NonconformanceService,
        private sessionManager: NcSessionManager
    ) {
        this.initializeLockIntegration();
    }

    private initializeLockIntegration(): void {
        // Listen for lock conflicts from session manager
        this.sessionManager.lockConflict$.subscribe(conflict => {
            this.handleLockConflict(conflict);
        });

        // Initialize lock conflict modal
        this.lockConflictModal = new NcLockConflictModalController(
            this.tipSharedService,
            null as any, // Will be set when used
            this.nonconformanceService
        );
    }

    /**
     * Enhanced lock acquisition with conflict detection and resolution
     */
    async acquireLock(ncsn: number, domain: NonconformanceDomain): Promise<boolean> {
        try {
            // Register session for multi-tab tracking
            this.sessionManager.registerSession(ncsn);

            // Attempt to acquire lock
            const lockResult = await this.attemptLockAcquisition(ncsn, domain);
            
            if (lockResult.success) {
                this.updateLockStatus(domain, ncsn, false, lockResult.lockStatus);
                return true;
            } else {
                // Handle lock conflict
                await this.handleLockAcquisitionFailure(ncsn, domain, lockResult);
                return false;
            }
        } catch (error) {
            console.error('Error acquiring lock:', error);
            this.handleLockServiceUnavailable(domain);
            return false;
        }
    }

    /**
     * Enhanced save validation with multi-user conflict detection
     */
    async validateBeforeSave(ncsn: number, domain: NonconformanceDomain, originalData: any): Promise<SaveValidationResult> {
        try {
            // Check if locked by another user
            if (domain.lockedByOther) {
                return {
                    canSave: false,
                    reason: 'RECORD_LOCKED_BY_ANOTHER_USER',
                    conflictType: 'locked_by_other'
                };
            }

            // Use session manager for comprehensive validation
            const validationResult = await this.sessionManager.validateBeforeSave(ncsn, originalData);
            
            if (validationResult) {
                return { canSave: true };
            } else {
                // Conflict will be handled by session manager's event emission
                return { 
                    canSave: false, 
                    reason: 'VALIDATION_CONFLICT_DETECTED',
                    conflictType: 'validation_failed'
                };
            }
        } catch (error) {
            console.error('Error validating save:', error);
            return {
                canSave: false,
                reason: 'VALIDATION_SERVICE_ERROR',
                conflictType: 'service_error'
            };
        }
    }

    /**
     * Enhanced form state management with lock integration
     */
    updateFormState(ncsn: number, isDirty: boolean, originalData: any): void {
        const formState: FormStateInfo = {
            isDirty,
            lastSaved: Date.now(),
            originalData,
            hasUnsavedChanges: isDirty
        };

        this.formStateSubject.next(formState);

        // Update session activity when form changes
        if (isDirty) {
            this.sessionManager.updateSessionActivity(ncsn);
        }
    }

    /**
     * Enhanced lock release with cleanup
     */
    async releaseLock(ncsn: number, domain: NonconformanceDomain, cleanup = false): Promise<void> {
        try {
            if (ncsn && ncsn !== 0) {
                const params = {
                    businessUnit: this.tipSharedService.angularDataService.getUserData().businessUnit,
                    loginId: this.tipSharedService.angularDataService.getUserData().loginId,
                    lockSN: ncsn,
                    moduleCode: "NC"
                };

                await firstValueFrom(this.nonconformanceService.unlockNc(params, cleanup));
                this.updateLockStatus(domain, 0, false);
                
                // Unregister session
                this.sessionManager.unregisterSession(ncsn);
            }
        } catch (error) {
            console.error('Error releasing lock:', error);
        }
    }

    /**
     * Enhanced phase transition validation
     */
    async validatePhaseTransition(fromPhase: string, toPhase: string, ncsn: number, domain: NonconformanceDomain): Promise<boolean> {
        try {
            // Check lock status before allowing transition
            const lockStatus = await this.sessionManager.checkLockStatus(ncsn);
            
            if (lockStatus?.isLocked && lockStatus.lockedBy !== this.tipSharedService.angularDataService.getUserData().loginId) {
                this.showLockConflictModal({
                    ncsn,
                    conflictType: 'locked_by_other',
                    lockStatus,
                    onCancel: () => {
                        // Stay on current phase
                    }
                }, domain);
                return false;
            }

            // Additional phase-specific validations
            if (toPhase === 'ncDiscrepancy' && fromPhase === 'ncIdentification') {
                // Ensure identification data is saved and valid
                if (domain.isNcUpdating || !domain.ncData?.ncRecord?.ncsn) {
                    this.tipSharedService.messageDialogBoxService.show(
                        'SAVE_IDENTIFICATION_BEFORE_PROCEEDING',
                        this.tipSharedService.enums.MESSAGE_DIALOG_BOX.OK
                    );
                    return false;
                }
            }

            return true;
        } catch (error) {
            console.error('Error validating phase transition:', error);
            return false;
        }
    }

    /**
     * Handle graceful degradation when lock services are unavailable
     */
    private handleLockServiceUnavailable(domain: NonconformanceDomain): void {
        // Show warning but allow continued use in read-only mode
        this.tipSharedService.messageDialogBoxService.show(
            'LOCK_SERVICE_UNAVAILABLE_READ_ONLY_MODE',
            this.tipSharedService.enums.MESSAGE_DIALOG_BOX.OK
        );

        // Set domain to read-only state
        domain.lockedByOther = true;
        domain.recordLockStatusMessage = 'Lock service temporarily unavailable - operating in read-only mode';
    }

    private async attemptLockAcquisition(ncsn: number, domain: NonconformanceDomain): Promise<{success: boolean, lockStatus?: RecordLockStatusDTO}> {
        const params = {
            businessUnit: this.tipSharedService.angularDataService.getUserData().businessUnit,
            loginId: this.tipSharedService.angularDataService.getUserData().loginId,
            ncsn: ncsn
        };

        const result = await firstValueFrom(this.nonconformanceService.nonconformanceLock(params));
        
        if (result?.lockStatus) {
            if (result.lockStatus.lockedBy === this.tipSharedService.angularDataService.getUserData().loginId) {
                return { success: true, lockStatus: result.lockStatus };
            } else {
                return { success: false, lockStatus: result.lockStatus };
            }
        }

        return { success: false };
    }

    private async handleLockAcquisitionFailure(ncsn: number, domain: NonconformanceDomain, lockResult: any): Promise<void> {
        const lockStatus = lockResult.lockStatus;
        
        if (lockStatus?.lockedInOtherSession === 'T') {
            // Same user, different session
            this.showLockConflictModal({
                ncsn,
                conflictType: 'locked_by_self_other_session',
                lockStatus,
                onOverride: async () => {
                    await this.overrideSessionLock(ncsn, domain);
                }
            }, domain);
        } else {
            // Locked by another user
            this.showLockConflictModal({
                ncsn,
                conflictType: 'locked_by_other',
                lockStatus,
                onRefresh: async () => {
                    await this.refreshLockStatus(ncsn, domain);
                }
            }, domain);
        }
    }

    private handleLockConflict(conflict: LockConflictEvent): void {
        // This will be called when session manager detects conflicts
        // Implementation depends on current domain context
        console.warn('Lock conflict detected:', conflict);
    }

    private showLockConflictModal(options: LockConflictOptions, domain: NonconformanceDomain): void {
        this.lockConflictModal.domain = domain;
        this.lockConflictModal.init(options);

        // Show the modal
        const modalElement = document.getElementById('ncLockConflictModal');
        if (modalElement) {
            modalElement.style.display = 'block';
            modalElement.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
        }
    }

    private async overrideSessionLock(ncsn: number, domain: NonconformanceDomain): Promise<void> {
        const params = {
            businessUnit: this.tipSharedService.angularDataService.getUserData().businessUnit,
            loginId: this.tipSharedService.angularDataService.getUserData().loginId,
            lockSN: ncsn,
            moduleCode: "NC"
        };

        const result = await firstValueFrom(this.nonconformanceService.updateRecordLockWithNewSession(params));
        
        if (result?.recordLock) {
            this.updateLockStatus(domain, result.recordLock.lockSn, false);
        }
    }

    private async refreshLockStatus(ncsn: number, domain: NonconformanceDomain): Promise<void> {
        const lockStatus = await this.sessionManager.checkLockStatus(ncsn);
        
        if (lockStatus) {
            const lockedByOther = lockStatus.isLocked && 
                lockStatus.lockedBy !== this.tipSharedService.angularDataService.getUserData().loginId;
            
            this.updateLockStatus(domain, lockedByOther ? 0 : ncsn, lockedByOther, lockStatus);
        }
    }

    private updateLockStatus(domain: NonconformanceDomain, lockSn: number, lockedByOther: boolean, lockStatus?: RecordLockStatusDTO): void {
        domain.lockedNcsn = lockSn;
        domain.lockedByOther = lockedByOther;
        
        if (lockStatus) {
            domain.recordLockStatusMessage = generateRecordLockInfoMessage(
                this.tipSharedService.angularDataService.getVari(),
                lockStatus
            );
            this.lockStatusSubject.next(lockStatus);
        }
    }
}