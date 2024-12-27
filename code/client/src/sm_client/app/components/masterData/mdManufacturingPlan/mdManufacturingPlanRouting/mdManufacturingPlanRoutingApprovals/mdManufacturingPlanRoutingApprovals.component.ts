'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
import { MdManufacturingPlanRoutingApprovalsService } from './mdManufacturingPlanRoutingApprovals.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'md-manufacturing-plan-routing-approvals',
    templateUrl: './mdManufacturingPlanRoutingApprovals.html'
})
export class MdManufacturingPlanRoutingApprovalsComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: MdManufacturingPlanDomain;
    angularDataService: AngularDataService;
    isScreenReadOnly: boolean;
    continueWithoutSaving: any;
    mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent;
    messageDialogBoxService: MessageDialogBoxService;
    thisContext: any;

    constructor(mdManufacturingPlanRoutingApprovalsService : MdManufacturingPlanRoutingApprovalsService, angularDataService : AngularDataService,  mdManufacturingPlanDomain: MdManufacturingPlanDomain, uiRouter : UIRouter, tipSharedService: TipSharedService, mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent) {
        super("routingApprovals", angularDataService, uiRouter, mdManufacturingPlanDomain,  tipSharedService);
        this.domain = mdManufacturingPlanDomain;
        this.angularDataService = angularDataService;
        this.mdManufactruingPlanRoutingComponent = mdManufactruingPlanRoutingComponent;
        super.activate();
        let self = this;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        });
        
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly
            || this.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"
            || this.domain.currentSelectedRecord.rStatus == 'I';
        } else {
            this.domain.routeScreenReadOnly = true;
        }
        this.isScreenReadOnly = this.domain.routeScreenReadOnly
            || (this.domain.alwEditRouteInspStepOnly
                && !this.domain.allowedOpMethods.includes(lodash.get(this.domain, "currentSelectedRoutingOperationStep.launchExternalType", "")));

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if (this.domain.routeRecordEdited) {
                this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
                return false;
            } else if (!transition.to().name.includes("routing") && this.canAddToPlan()) {
                return this.showMessageBox('WARN_ON_NO_ADD_TO_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
                });
            }
        });
        this.thisContext = this;
    }

    canAddToPlan(): boolean {
        return this.domain.findRoutingStart == true && !objectIsEmpty(this.domain.routingData.gRouteCode) && 
            this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    refreshParentData() {
        this.mdManufactruingPlanRoutingComponent.getManufacturingPlanRouteCodeData();
    }
}

