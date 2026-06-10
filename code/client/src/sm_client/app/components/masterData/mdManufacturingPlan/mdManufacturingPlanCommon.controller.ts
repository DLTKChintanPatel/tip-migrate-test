'use strict';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from './mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import { ManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model';
import { firstValueFrom } from 'rxjs';
import * as lodash from 'lodash';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class MdManufacturingPlanCommonController extends  BaseComponentController  {
    domain: MdManufacturingPlanDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, mdManufacturingPlanDomain, tipSharedService, router);
        this.tipSharedService = tipSharedService;
        this.domain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            // TODO: Fix hlog usage - $log.info('Record Refreshed');
            this.getLatestManufacturingPlan(true);
        });
    }

    recordChanged() {
        if (!this.domain.newRecord() && this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            return;
        }
        this.domain.recordEdited.set(true);
        if (!this.domain.newRecord() && this.domain?.currentSelectedRecord?.planNumber > 0) {
            this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        }
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        this.domain.dispatchEvent("CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES");
    }

    async getPlanAssociatedLockedRecordsStatus(planNumber: number, planRevision: number, bussinessUnit: string, actionItem: string): Promise<boolean> {
        const params: ManufacturingPlanRequestDTO = {
            planNumber: planNumber,
            planRevision: planRevision,
            businessUnit: bussinessUnit,
            actionItem: actionItem
        };
    
        const response = await firstValueFrom(this.angularDataService.getPlanAssociatedLockedRecordsStatus(params));
        const data = response.body;
    
        if (data.message && data.messageType === 'INFO') {
            this.warningMessage = data.message;
            this.messageDialogBoxService.show(
                this.getVariMessage(this.warningMessage),
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
            return true;
        }
    
        return false;
    }

    async getLatestManufacturingPlan(isRefreshRecord: boolean = false, isPlanChanged: boolean = false) {
        let params: ManufacturingPlanRequestDTO = {
            planNumber: this.domain.currentSelectedRecord.planNumber,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        }
        const response = await firstValueFrom(this.angularDataService.getLatestManufacturingPlan(params));
        const data = response.body;
        if (data.message) {
            // TODO: Fix hlog usage - $log.info('Unable to fetch manufacturing latest plan');
        } else {
            if (data.manufacturingPlan) {
                this.domain.latestManufacturingPlan = lodash.cloneDeep(data.manufacturingPlan);
                if (isPlanChanged || isRefreshRecord) {
                    this.domain.currentSelectedRecord = data.manufacturingPlan;
                    let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                    if (index > -1) {
                        this.domain.manufacturingPlanListGridData[index] = this.domain.currentSelectedRecord;
                    }
    
                    index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                    if (index > -1) {
                        this.domain.manufacturingPlanListGridDataResult[index] = this.domain.currentSelectedRecord;
                    }
                    this.domain.currentRecordIndex.set(index);
                }
                if (isRefreshRecord) {
                    this.domain.dispatchEvent('RECORD_REFRESHED');
                }
            }
            if (isPlanChanged) {
                this.domain.setDisableUpdatedPlanStatus(false);
                this.domain.dispatchEvent("MANUFACTURING_PLAN_RECORD_CHANGED");
            }
        }
    }

    hasPlanRevisionOrApprovalStatusChanged(): boolean {
        const latestPlan = this.domain.latestManufacturingPlan;
        const currentRecord = this.domain.currentSelectedRecord;

        if (isObjectNullOrEmpty(latestPlan)) {
            return false;
        }
        let higherOreLower = 'higher';
        if (latestPlan.planRevision !== currentRecord.planRevision) {
            higherOreLower = latestPlan.planRevision > currentRecord.planRevision? 'higher': 'lower';
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_REVISION_MISMATCH_MESSAGE",
                latestPlan.planRevision.toString(),
                higherOreLower
            );
            this.domain.isScreenReadOnly.set(true);
            this.domain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        if (latestPlan.planApprovalStatus !== currentRecord.planApprovalStatus) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_APPROVAL_STATUS_MISMATCH_MESSAGE",
                latestPlan.planApprovalStatus
            );
            this.domain.isScreenReadOnly.set(true);
            this.domain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        return false;
    }

    private showMismatchWarning(messageKey: string, planRevisionOrStatus: string, higherOreLower: string = 'higher'): void {
        const rawMessage = this.getVariMessage(messageKey);
        this.warningMessage = rawMessage.replace("%1%", planRevisionOrStatus);
        this.warningMessage = this.warningMessage.replace("%2%", higherOreLower);
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    checkForOutdatedPlanAndlockRecord(): boolean {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            return true;
        }
        if (this.domain?.currentSelectedRecord?.planNumber > 0) {
            this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        }
        return false;
    }

    isRecordLocked(): boolean {
        return this.domain.lockedSn != 0 || this.domain.lockedByOther;
    }

     // TFS-2506384: Check if business unit has DELTEK interface profile
    doesBuHaveDeltekInterfaceProfile(): boolean {
        return this.userData.interfaceProfileListForCurrentBU?.find(item => item.mrpType === 'DELTEK') != null;
    }

}