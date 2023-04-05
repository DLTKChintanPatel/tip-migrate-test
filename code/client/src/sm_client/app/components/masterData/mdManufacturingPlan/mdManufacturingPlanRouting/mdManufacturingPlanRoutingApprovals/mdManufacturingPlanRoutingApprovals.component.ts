//LINT_TAG EC05438D6800355B83B68E12EA13CEF3349A252178C416FBF567CEC45BCCC1BA
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from '../../../../common/enums-angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
import { MdManufacturingPlanRoutingApprovalsService } from './mdManufacturingPlanRoutingApprovals.service';

@Component({
	selector: 'md-manufacturing-plan-routing-approvals',
    templateUrl: './mdManufacturingPlanRoutingApprovals.html'
})
export class MdManufacturingPlanRoutingApprovalsComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: MdManufacturingPlanDomain;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    isScreenReadOnly: boolean;
    continueWithoutSaving: any;
    mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent;
    messageDialogBoxService: MessageDialogBoxService;
    
    constructor(mdManufacturingPlanRoutingApprovalsService : MdManufacturingPlanRoutingApprovalsService, angularDataService : AngularDataService,  mdManufacturingPlanDomain: MdManufacturingPlanDomain, uiRouter : UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent) {
        super("routingApprovals", angularDataService, uiRouter, mdManufacturingPlanDomain,  tipSharedService);
        this.domain = mdManufacturingPlanDomain;
        this.angularDataService = angularDataService;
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
    }

    refreshParentData() {
        this.mdManufactruingPlanRoutingComponent.getManufacturingPlanRouteCodeData();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}

