'use strict';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanRoutingDomain } from './mdManufacturingPlanRouting.domain';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import lodash from 'lodash';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

export class MdManufacturingPlanRoutingCommonController extends  BaseComponentController  {
    domain: MdManufacturingPlanDomain;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, mdRoutingDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, mfgRoutingDomain: MdManufacturingPlanRoutingDomain) {
        super(name, angularDataService, uiRouter, mdRoutingDomain, tipSharedService);
        this.tipSharedService = tipSharedService;
        this.domain = mdRoutingDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

    }

    hasPlanRevisionOrApprovalStatusChanged(): boolean {
        if (!this.domain.isMfgPlanUpdated()) {
            return false;
        }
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
            this.domain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        if (latestPlan.planApprovalStatus !== currentRecord.planApprovalStatus) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_APPROVAL_STATUS_MISMATCH_MESSAGE",
                latestPlan.planApprovalStatus
            );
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
}