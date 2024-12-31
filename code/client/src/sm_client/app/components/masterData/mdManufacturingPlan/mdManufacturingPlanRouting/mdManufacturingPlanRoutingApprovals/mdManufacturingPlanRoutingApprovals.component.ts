'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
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
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        });
        
        if (!objectIsEmpty(this.domain.currentSelectedRecord)) {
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
        this.thisContext = this;
    }

    canAddToPlan(): boolean {
        return this.domain.findRoutingStart && !objectIsEmpty(this.domain.routingData.gRouteCode) && 
            this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    refreshParentData() {
        this.mdManufactruingPlanRoutingComponent.getManufacturingPlanRouteCodeData();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType != "stateChange") {
            return true;
        } else if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        } else if (!transitionInfo.goingToState.includes("routing") && this.canAddToPlan()) {
            return this.showMessageBox('WARN_ON_NO_ADD_TO_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
            });
        }
        return true;
    }
}

