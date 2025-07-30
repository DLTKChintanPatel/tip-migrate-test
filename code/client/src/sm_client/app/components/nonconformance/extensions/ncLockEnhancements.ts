/**
 * Enhanced lock management methods for NC forms
 * This file contains additional methods to be integrated with NonconformanceCommonController
 * to provide enhanced lock management functionality as specified in the requirements.
 */

import { NonconformanceCommonController } from "../nonconformanceCommon.controller";
import { NcLockIntegrationService, SaveValidationResult } from "../services/ncLockIntegration.service";
import { NcSessionManager } from "../services/ncSessionManager.service";
import { RecordLockStatusDTO } from "../../../common/dataservice/dto/recordLockStatusDTO.model";
import { firstValueFrom } from "../../../utils/observableUtils";

export class NcLockEnhancements {
    
    /**
     * Enhanced data modification handler with lock integration
     */
    static enhancedDataModified(controller: NonconformanceCommonController, lockService: NcLockIntegrationService): void {
        if (controller.domain.ncRecord.ncsn) {
            controller.domain.isNcUpdating = true;
            
            // Use enhanced lock acquisition
            lockService.acquireLock(controller.domain.ncRecord.ncsn, controller.domain)
                .then(success => {
                    if (success) {
                        // Update form state
                        lockService.updateFormState(
                            controller.domain.ncRecord.ncsn, 
                            true, 
                            controller.domain.ncData
                        );
                    }
                })
                .catch(error => {
                    console.error('Enhanced lock acquisition failed:', error);
                    controller.domain.isNcUpdating = false;
                });
        }
    }

    /**
     * Enhanced save data validation with conflict detection
     */
    static async enhancedSaveData(
        controller: NonconformanceCommonController, 
        lockService: NcLockIntegrationService,
        originalSaveMethod: () => Promise<any>
    ): Promise<boolean> {
        const ncsn = controller.domain.ncRecord.ncsn;
        
        if (!ncsn) {
            // New record - proceed with normal save
            return await originalSaveMethod();
        }

        // Enhanced validation before save
        const validationResult: SaveValidationResult = await lockService.validateBeforeSave(
            ncsn, 
            controller.domain, 
            controller.domain.ncData
        );

        if (!validationResult.canSave) {
            // Show appropriate error message
            const message = controller.getVariMessage(validationResult.reason || 'SAVE_VALIDATION_FAILED');
            controller.tipSharedService.messageDialogBoxService.show(
                message, 
                controller.enums.MESSAGE_DIALOG_BOX.OK
            );
            return false;
        }

        try {
            // Proceed with save
            const result = await originalSaveMethod();
            
            if (result) {
                // Update form state after successful save
                lockService.updateFormState(ncsn, false, controller.domain.ncData);
            }
            
            return result;
        } catch (error) {
            console.error('Enhanced save failed:', error);
            return false;
        }
    }

    /**
     * Enhanced navigation with phase transition validation
     */
    static async enhancedNavigateToPage(
        controller: NonconformanceCommonController,
        lockService: NcLockIntegrationService,
        pageName: string,
        params?: any,
        reloadPage?: boolean
    ): Promise<boolean> {
        const ncsn = controller.domain.ncRecord?.ncsn;
        
        if (ncsn) {
            const currentState = controller.tipSharedService.stateInfoService.getCurrentState();
            const fromPhase = NcLockEnhancements.extractPhaseFromState(currentState);
            const toPhase = pageName;

            // Enhanced phase transition validation
            const canTransition = await lockService.validatePhaseTransition(
                fromPhase, 
                toPhase, 
                ncsn, 
                controller.domain
            );

            if (!canTransition) {
                return false;
            }
        }

        // Proceed with normal navigation
        controller.navigateToPage(pageName, params, reloadPage);
        return true;
    }

    /**
     * Enhanced component destruction with proper cleanup
     */
    static enhancedOnDestroy(
        controller: NonconformanceCommonController,
        lockService: NcLockIntegrationService,
        sessionManager: NcSessionManager
    ): void {
        const ncsn = controller.domain?.ncData?.ncRecord?.ncsn;
        
        if (ncsn) {
            // Enhanced lock release with cleanup
            lockService.releaseLock(ncsn, controller.domain, true)
                .catch(error => console.error('Enhanced lock release failed:', error));
        }

        // Call original destroy logic
        controller.domain.isNcUpdating = false;
        controller.domain.ncTypeModified = false;
        
        if (controller.dmWhereUsedDataChanged && ncsn) {
            controller.applyDmWhereUsedChanges(
                controller.userData.businessUnit, 
                "NC", 
                ncsn, 
                ncsn, 
                controller.domain.ncData.ncRecord.ncPn
            );
        }
    }

    /**
     * Enhanced lock check with real-time status updates
     */
    static async enhancedCheckRecordLockStatus(
        controller: NonconformanceCommonController,
        sessionManager: NcSessionManager,
        ncsn: number
    ): Promise<RecordLockStatusDTO> {
        const previousLock = controller.domain.lockedByOther;
        controller.domain.lockedByOther = false;
        controller.domain.recordLockStatusMessage = "";

        try {
            const lockStatus = await sessionManager.checkLockStatus(ncsn);
            
            if (lockStatus) {
                if (lockStatus.isLocked && lockStatus.lockedBy !== controller.userData.loginId) {
                    const message = controller.generateRecordLockInfoMessage(controller.vari, lockStatus);
                    controller.domain.recordLockStatusMessage = message;
                    controller.updateLockStatus(0, true);
                    
                    // Show enhanced conflict resolution if this is a new lock
                    if (!previousLock) {
                        controller.tipSharedService.messageDialogBoxService.show(
                            message, 
                            controller.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    }
                } else if (lockStatus.isLocked && lockStatus.lockedBy === controller.userData.loginId) {
                    const message = controller.generateRecordLockInfoMessage(controller.vari, lockStatus);
                    controller.domain.recordLockStatusMessage = message;
                    
                    if (lockStatus.lockedInOtherSession === 'T') {
                        // Handle same user different session scenario
                        const response = await controller.tipSharedService.messageDialogBoxService.show(
                            "LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", 
                            controller.enums.MESSAGE_DIALOG_BOX.YESNO
                        );
                        
                        if (response === controller.enums.MESSAGE_DIALOG_BOX.YES) {
                            await controller.updateRecordLockWithNewSession("NC", ncsn);
                        } else {
                            controller.updateLockStatus(0, true);
                        }
                    } else {
                        controller.updateLockStatus(ncsn, false);
                    }
                } else {
                    // Not locked
                    controller.updateLockStatus(0, false);
                }
            }

            return lockStatus;
        } catch (error) {
            console.error('Enhanced lock status check failed:', error);
            
            // Graceful degradation
            controller.domain.recordLockStatusMessage = "Lock service temporarily unavailable";
            controller.domain.lockedByOther = true;
            
            return null;
        }
    }

    /**
     * Enhanced save or cancel data validation
     */
    static enhancedSaveOrCancelData(
        controller: NonconformanceCommonController,
        lockService: NcLockIntegrationService
    ): boolean {
        const hasUnsavedChanges = controller.isEditingRecord();
        
        // Check if locked by another user
        if (controller.domain.lockedByOther) {
            return false;
        }

        // Check for session conflicts
        const ncsn = controller.domain.ncRecord?.ncsn;
        if (ncsn && hasUnsavedChanges) {
            // Update session activity
            lockService.updateFormState(ncsn, hasUnsavedChanges, controller.domain.ncData);
        }

        return hasUnsavedChanges;
    }

    /**
     * Enhanced form field change handler
     */
    static enhancedOnFieldChange(
        controller: NonconformanceCommonController,
        lockService: NcLockIntegrationService,
        fieldName: string,
        newValue: any
    ): void {
        const ncsn = controller.domain.ncRecord?.ncsn;
        
        if (ncsn) {
            // Mark form as dirty and update session
            lockService.updateFormState(ncsn, true, controller.domain.ncData);
            
            // Trigger data modified if not already triggered
            if (!controller.domain.isNcUpdating) {
                NcLockEnhancements.enhancedDataModified(controller, lockService);
            }
        }
    }

    /**
     * Extract phase name from UI state
     */
    private static extractPhaseFromState(stateName: string): string {
        if (stateName.includes('ncidentification')) return 'ncIdentification';
        if (stateName.includes('ncdiscrepancy')) return 'ncDiscrepancy';
        if (stateName.includes('ncdisposition')) return 'ncDisposition';
        if (stateName.includes('ncclosure')) return 'ncClosure';
        if (stateName.includes('ncapprovals')) return 'ncApprovals';
        return 'unknown';
    }

    /**
     * Enhanced can create validation
     */
    static enhancedCanCreate(
        controller: NonconformanceCommonController
    ): boolean {
        // Original logic
        let allowNcCreation = false;
        if (controller.domain.isShopFloorNc) {
            allowNcCreation = (controller.domain.externalDomain && 
                controller.domain.externalDomain.currentOperationInfo?.woOperationStepRecord?.launchExternalType === 'N');
        } else {
            allowNcCreation = true;
        }

        const baseCanCreate = (controller.domain.userHasEditAccess && 
                             controller.domain.getPwAdmin().allowDocumentCreation === 'T' && 
                             !controller.isEditingRecord() &&
                             controller.domain.externalCreateFlag && 
                             allowNcCreation);

        // Additional check: ensure no conflicting locks in current session
        if (baseCanCreate && controller.domain.lockedByOther) {
            return false;
        }

        return baseCanCreate;
    }

    /**
     * Enhanced process button validation
     */
    static enhancedIsProcessEnabled(
        controller: NonconformanceCommonController
    ): boolean {
        // Check if locked by another user
        if (controller.domain.lockedByOther) {
            return false;
        }

        // Original process enable logic would go here
        // For now, return true if not locked by others
        return !controller.domain.isNcCreating && !controller.domain.isNcUpdating;
    }
}