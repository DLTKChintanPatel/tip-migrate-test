'use strict';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from './mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import { ManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model';
import { firstValueFrom } from 'rxjs';
import lodash from 'lodash';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class MdManufacturingPlanCommonController extends  BaseComponentController  {
    domain: MdManufacturingPlanDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, mdManufacturingPlanDomain, tipSharedService);
        this.tipSharedService = tipSharedService;
        this.domain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            $log.info('Record Refreshed');
            this.getLatestManufacturingPlan(true);
        });
    }

    recordChanged() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            return;
        }
        this.domain.recordEdited = true;
        if (this.domain?.currentSelectedRecord?.planNumber > 0) {
            this.lockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        }
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
        this.unlockRecord(this.domain.currentSelectedRecord.planNumber, this.domain);
        this.domain.dispatchEvent("CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES");
    }

    async getPlanAssociatedLockedRecordsStatus(planNumber: number, planRevision: number, bussinessUnit: string): Promise<boolean> {
        const params: ManufacturingPlanRequestDTO = {
            planNumber: planNumber,
            planRevision: planRevision,
            businessUnit: bussinessUnit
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

    getLatestManufacturingPlan(isRefreshRecord = false) {
        let params: ManufacturingPlanRequestDTO = {
            planNumber: this.domain.currentSelectedRecord.planNumber,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        }
        this.angularDataService.getLatestManufacturingPlan(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                $log.info('Unable to fetch manufacturing latest plan');
            } else {
                if (data.manufacturingPlan) {
                    this.domain.latestManufacturingPlan = lodash.cloneDeep(data.manufacturingPlan);
                    if (isRefreshRecord) {
                        this.domain.currentSelectedRecord = data.manufacturingPlan;
                        let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                        if (index > -1) {
                            this.domain.manufacturingPlanListGridData[index] = this.domain.currentSelectedRecord;
                        }
        
                        index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                        if (index > -1) {
                            this.domain.manufacturingPlanListGridDataResult[index] = this.domain.currentSelectedRecord;
                        }
                        this.domain.currentRecordIndex = index;
                        this.domain.dispatchEvent('RECORD_REFRESHED');
                    }
                }
            }
        })
    }

    hasPlanRevisionOrApprovalStatusChanged(): boolean {
        const latestPlan = this.domain.latestManufacturingPlan;
        const currentRecord = this.domain.currentSelectedRecord;

        if (isObjectNullOrEmpty(latestPlan)) {
            return false;
        }

        if (latestPlan.planRevision !== currentRecord.planRevision) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_REVISION_MISMATCH_MESSAGE",
                latestPlan.planRevision
            );
            return true;
        }

        if (latestPlan.planApprovalStatus !== currentRecord.planApprovalStatus) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_APPROVAL_STATUS_MISMATCH_MESSAGE",
                latestPlan.planApprovalStatus
            );
            return true;
        }

        return false;
    }

    private showMismatchWarning(messageKey: string, valueToReplace: string): void {
        const rawMessage = this.getVariMessage(messageKey);
        this.warningMessage = rawMessage.replace("%1%", valueToReplace);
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
}