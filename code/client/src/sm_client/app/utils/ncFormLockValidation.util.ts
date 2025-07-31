import { firstValueFrom } from 'rxjs';
import { FormLockState } from '../components/nonconformance/ncFormLockManager.service';
import { RecordLockStatusDTO } from '../common/dataservice/dto/recordLockStatusDTO.model';
import { RecordLockingRequestDTO } from '../common/dataservice/dto/recordLockingRequestDTO.model';
import { generateRecordLockInfoMessage } from './recordLockUtils';
import NonconformanceService from '../components/nonconformance/nonconformance.service';

export interface SaveValidationResult {
    canSave: boolean;
    reason?: string;
    lockState?: FormLockState;
    requiresRefresh?: boolean;
    suggestedAction?: 'ACQUIRE_LOCK' | 'REFRESH_DATA' | 'CONTACT_USER' | 'RETRY_LATER';
}

export interface SaveValidationOptions {
    allowOverride?: boolean;
    checkDataFreshness?: boolean;
    warnOnConflict?: boolean;
    timeoutMs?: number;
}

export class NcFormLockValidationUtil {
    
    constructor(
        private nonconformanceService: NonconformanceService
    ) {}

    /**
     * Comprehensive save validation that checks lock status and data conflicts
     */
    async validateSaveOperation(
        ncsn: number,
        userData: any,
        vari: any,
        options: SaveValidationOptions = {}
    ): Promise<SaveValidationResult> {
        
        const defaultOptions: SaveValidationOptions = {
            allowOverride: false,
            checkDataFreshness: true,
            warnOnConflict: true,
            timeoutMs: 5000,
            ...options
        };

        // Basic validation
        if (!ncsn || ncsn === 0) {
            return {
                canSave: true, // New records can always be saved
                reason: 'New record - no lock validation required'
            };
        }

        if (!userData || !userData.loginId) {
            return {
                canSave: false,
                reason: 'Invalid user data',
                suggestedAction: 'RETRY_LATER'
            };
        }

        try {
            // Check current lock status
            const lockStatus = await this.checkRecordLockStatus(ncsn, userData);
            
            if (!lockStatus) {
                return {
                    canSave: false,
                    reason: 'Unable to verify lock status',
                    suggestedAction: 'RETRY_LATER'
                };
            }

            // Process lock status and determine if save is allowed
            return this.processLockStatusForSave(lockStatus, userData, vari, defaultOptions);

        } catch (error) {
            console.error('Error validating save operation:', error);
            
            return {
                canSave: false,
                reason: 'Lock validation failed: ' + (error as Error).message,
                suggestedAction: 'RETRY_LATER'
            };
        }
    }

    /**
     * Validate multiple save operations in batch
     */
    async validateBatchSaveOperations(
        ncsnList: number[],
        userData: any,
        vari: any,
        options: SaveValidationOptions = {}
    ): Promise<Map<number, SaveValidationResult>> {
        
        const results = new Map<number, SaveValidationResult>();
        
        // Process each NCSN concurrently for better performance
        const validationPromises = ncsnList.map(async ncsn => {
            const result = await this.validateSaveOperation(ncsn, userData, vari, options);
            results.set(ncsn, result);
        });

        await Promise.all(validationPromises);
        return results;
    }

    /**
     * Pre-save lock acquisition with validation
     */
    async acquireLockForSave(
        ncsn: number,
        userData: any,
        vari: any,
        forceAcquire: boolean = false
    ): Promise<SaveValidationResult> {
        
        try {
            // First check if we already have the lock
            const currentStatus = await this.checkRecordLockStatus(ncsn, userData);
            
            if (currentStatus?.isLocked && currentStatus.lockedBy === userData.loginId) {
                if (currentStatus.lockedInOtherSession === 'T' && !forceAcquire) {
                    return {
                        canSave: false,
                        reason: 'Record is locked in another session',
                        suggestedAction: 'ACQUIRE_LOCK',
                        lockState: this.convertToFormLockState(currentStatus, ncsn)
                    };
                }
                
                return {
                    canSave: true,
                    reason: 'Lock already acquired',
                    lockState: this.convertToFormLockState(currentStatus, ncsn)
                };
            }

            // Attempt to acquire lock
            const lockResult = await this.acquireRecordLock(ncsn, userData);
            
            if (lockResult?.lockStatus) {
                return this.processLockStatusForSave(
                    lockResult.lockStatus, 
                    userData, 
                    vari, 
                    { allowOverride: forceAcquire }
                );
            }

            return {
                canSave: false,
                reason: 'Failed to acquire lock',
                suggestedAction: 'RETRY_LATER'
            };

        } catch (error) {
            console.error('Error acquiring lock for save:', error);
            
            return {
                canSave: false,
                reason: 'Lock acquisition failed: ' + (error as Error).message,
                suggestedAction: 'RETRY_LATER'
            };
        }
    }

    /**
     * Validate save operation with data freshness check
     */
    async validateSaveWithFreshnessCheck(
        ncsn: number,
        currentDataChecksum: string,
        userData: any,
        vari: any
    ): Promise<SaveValidationResult> {
        
        const saveValidation = await this.validateSaveOperation(ncsn, userData, vari, {
            checkDataFreshness: true
        });

        if (!saveValidation.canSave) {
            return saveValidation;
        }

        // Additional freshness check if checksum is provided
        if (currentDataChecksum) {
            const freshData = await this.getRecordDataChecksum(ncsn, userData);
            
            if (freshData && freshData !== currentDataChecksum) {
                return {
                    canSave: false,
                    reason: 'Record has been modified by another user',
                    requiresRefresh: true,
                    suggestedAction: 'REFRESH_DATA',
                    lockState: saveValidation.lockState
                };
            }
        }

        return saveValidation;
    }

    /**
     * Generate save conflict resolution options
     */
    generateConflictResolutionOptions(
        lockState: FormLockState,
        userData: any
    ): Array<{
        action: string;
        label: string;
        description: string;
        recommended: boolean;
        consequences: string;
    }> {
        
        const options = [];

        // Option 1: Refresh data
        options.push({
            action: 'REFRESH_DATA',
            label: 'Refresh and retry',
            description: 'Load the latest data and try saving again',
            recommended: true,
            consequences: 'Your unsaved changes may be lost'
        });

        // Option 2: Force override (if same user in different session)
        if (lockState.lockedBy === userData.loginId && lockState.lockedInOtherSession) {
            options.push({
                action: 'FORCE_OVERRIDE',
                label: 'Take control',
                description: 'Transfer lock from your other session',
                recommended: false,
                consequences: 'May cause data loss in other session'
            });
        }

        // Option 3: Save as new record
        options.push({
            action: 'SAVE_AS_NEW',
            label: 'Save as new record',
            description: 'Create a new NC record with your changes',
            recommended: false,
            consequences: 'Creates duplicate record that may need merging'
        });

        // Option 4: Cancel save
        options.push({
            action: 'CANCEL_SAVE',
            label: 'Cancel save',
            description: 'Keep your changes and try again later',
            recommended: false,
            consequences: 'Changes remain unsaved'
        });

        return options;
    }

    /**
     * Create save operation summary for logging and auditing
     */
    createSaveValidationSummary(
        ncsn: number,
        validationResult: SaveValidationResult,
        userData: any
    ): any {
        
        return {
            timestamp: new Date().toISOString(),
            ncsn: ncsn,
            userId: userData.loginId,
            businessUnit: userData.businessUnit,
            validationResult: {
                canSave: validationResult.canSave,
                reason: validationResult.reason,
                suggestedAction: validationResult.suggestedAction,
                requiresRefresh: validationResult.requiresRefresh
            },
            lockState: validationResult.lockState ? {
                isLocked: validationResult.lockState.isLocked,
                lockedBy: validationResult.lockState.lockedBy,
                canEdit: validationResult.lockState.canEdit,
                lockedInOtherSession: validationResult.lockState.lockedInOtherSession
            } : null
        };
    }

    // Private helper methods

    private async checkRecordLockStatus(ncsn: number, userData: any): Promise<RecordLockStatusDTO | null> {
        const params: RecordLockingRequestDTO = {
            businessUnit: userData.businessUnit,
            loginId: userData.loginId,
            lockSN: ncsn,
            moduleCode: 'NC'
        };

        return firstValueFrom(this.nonconformanceService.recordLockStatus(params));
    }

    private async acquireRecordLock(ncsn: number, userData: any): Promise<any> {
        const params = {
            businessUnit: userData.businessUnit,
            loginId: userData.loginId,
            ncsn: ncsn
        };

        return firstValueFrom(this.nonconformanceService.nonconformanceLock(params));
    }

    private async getRecordDataChecksum(ncsn: number, userData: any): Promise<string | null> {
        // This would need to be implemented based on the specific checksum mechanism
        // For now, return null to skip freshness check
        return null;
    }

    private processLockStatusForSave(
        lockStatus: RecordLockStatusDTO,
        userData: any,
        vari: any,
        options: SaveValidationOptions
    ): SaveValidationResult {
        
        const isOwnLock = lockStatus.lockedBy === userData.loginId;
        const isOtherSession = lockStatus.lockedInOtherSession === 'T';
        const lockState = this.convertToFormLockState(lockStatus, lockStatus.lockSN || 0);

        // Not locked - can save
        if (!lockStatus.isLocked) {
            return {
                canSave: true,
                reason: 'Record is not locked',
                lockState: lockState
            };
        }

        // Locked by current user in same session - can save
        if (isOwnLock && !isOtherSession) {
            return {
                canSave: true,
                reason: 'Record is locked by current user',
                lockState: lockState
            };
        }

        // Locked by current user in different session
        if (isOwnLock && isOtherSession) {
            return {
                canSave: options.allowOverride || false,
                reason: 'Record is locked by same user in different session',
                suggestedAction: 'ACQUIRE_LOCK',
                lockState: lockState
            };
        }

        // Locked by different user
        return {
            canSave: false,
            reason: generateRecordLockInfoMessage(vari, lockStatus),
            suggestedAction: 'CONTACT_USER',
            lockState: lockState
        };
    }

    private convertToFormLockState(lockStatus: RecordLockStatusDTO, ncsn: number): FormLockState {
        const isOwnLock = lockStatus.lockedBy === lockStatus.lockedBy; // This would need user context
        const isOtherSession = lockStatus.lockedInOtherSession === 'T';

        return {
            isLocked: lockStatus.isLocked || false,
            lockedBy: lockStatus.lockedBy,
            lockedByName: lockStatus.lockedByName,
            lockedInOtherSession: isOtherSession,
            lockMessage: lockStatus.recordLockMessage,
            canEdit: isOwnLock && !isOtherSession,
            ncsn: ncsn,
            sessionId: lockStatus.sessionId
        };
    }
}