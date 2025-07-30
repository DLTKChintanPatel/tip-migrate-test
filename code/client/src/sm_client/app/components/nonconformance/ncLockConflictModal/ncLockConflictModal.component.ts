import { BaseComponentController } from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import NonconformanceService from "../nonconformance.service";
import { NonconformanceGetRequestDTO } from "../../../common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { RecordLockStatusDTO } from "../../../common/dataservice/dto/recordLockStatusDTO.model";
import { firstValueFrom } from "../../../utils/observableUtils";
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";

export interface LockConflictOptions {
    ncsn: number;
    conflictType: 'locked_by_other' | 'locked_by_self_other_session' | 'data_changed';
    lockStatus?: RecordLockStatusDTO;
    onRefresh?: () => Promise<void>;
    onOverride?: () => Promise<void>;
    onCancel?: () => void;
}

export class NcLockConflictModalController extends BaseComponentController {
    options: LockConflictOptions;
    isRefreshing = false;
    isOverriding = false;
    
    constructor(
        public tipSharedService: TipSharedService,
        public domain: NonconformanceDomain,
        public nonconformanceService: NonconformanceService
    ) {
        super('ncLockConflictModal', tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    init(options: LockConflictOptions) {
        this.options = options;
    }

    get conflictMessage(): string {
        switch (this.options.conflictType) {
            case 'locked_by_other':
                return this.options.lockStatus 
                    ? generateRecordLockInfoMessage(this.vari, this.options.lockStatus)
                    : this.getVariMessage('RECORD_LOCKED_BY_ANOTHER_USER');
            case 'locked_by_self_other_session':
                return this.getVariMessage('LOCKED_BY_SAME_USER_IN_OTHER_SESSION_ENHANCED');
            case 'data_changed':
                return this.getVariMessage('NC_DATA_CHANGED_BY_ANOTHER_USER');
            default:
                return this.getVariMessage('RECORD_LOCK_CONFLICT');
        }
    }

    get canRefresh(): boolean {
        return this.options.conflictType !== 'locked_by_other';
    }

    get canOverride(): boolean {
        return this.options.conflictType === 'locked_by_self_other_session' ||
               (this.options.conflictType === 'data_changed' && this.hasOverridePermission());
    }

    get showWarning(): boolean {
        return this.options.conflictType === 'data_changed';
    }

    hasOverridePermission(): boolean {
        return this.userData.consolidatedSecurityGroup.allowNcLockOverride === 'T';
    }

    async refreshData(): Promise<void> {
        if (this.isRefreshing || !this.options.onRefresh) return;
        
        this.isRefreshing = true;
        try {
            await this.options.onRefresh();
            this.closeModal();
        } catch (error) {
            this.tipSharedService.messageDialogBoxService.show(
                this.getVariMessage('ERROR_REFRESHING_DATA'), 
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
        } finally {
            this.isRefreshing = false;
        }
    }

    async overrideData(): Promise<void> {
        if (this.isOverriding || !this.options.onOverride) return;

        const confirmMessage = this.options.conflictType === 'data_changed' 
            ? this.getVariMessage('CONFIRM_OVERRIDE_CHANGED_DATA')
            : this.getVariMessage('CONFIRM_OVERRIDE_SESSION_LOCK');

        const response = await this.tipSharedService.messageDialogBoxService.show(
            confirmMessage, 
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        );

        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
            this.isOverriding = true;
            try {
                await this.options.onOverride();
                this.closeModal();
            } catch (error) {
                this.tipSharedService.messageDialogBoxService.show(
                    this.getVariMessage('ERROR_OVERRIDING_DATA'), 
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            } finally {
                this.isOverriding = false;
            }
        }
    }

    cancelAction(): void {
        if (this.options.onCancel) {
            this.options.onCancel();
        }
        this.closeModal();
    }

    private closeModal(): void {
        const modalElement = document.getElementById('ncLockConflictModal');
        if (modalElement) {
            modalElement.style.display = 'none';
            modalElement.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
            
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
        }
    }

    async checkLockStatus(): Promise<RecordLockStatusDTO | null> {
        if (!this.options.ncsn) return null;

        try {
            const params = {
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId,
                lockSN: this.options.ncsn,
                moduleCode: "NC"
            };

            return await firstValueFrom(this.nonconformanceService.recordLockStatus(params));
        } catch (error) {
            console.error('Error checking lock status:', error);
            return null;
        }
    }
}