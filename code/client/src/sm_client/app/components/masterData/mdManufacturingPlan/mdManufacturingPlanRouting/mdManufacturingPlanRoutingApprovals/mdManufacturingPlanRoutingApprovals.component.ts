'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// MIGRATION: UI-Router removed, using NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
import { MdManufacturingPlanRoutingApprovalsService } from './mdManufacturingPlanRoutingApprovals.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MdManufacturingPlanRoutingDomain } from '../mdManufacturingPlanRouting.domain';
import { MdManufacturingPlanRoutingCommonController } from '../MdManufacturingPlanRoutingCommonController.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';

@Component({
	selector: 'md-manufacturing-plan-routing-approvals',
    templateUrl: './mdManufacturingPlanRoutingApprovals.html',
    standalone: true,
    imports: [
        GenericApprovalComponent
    ]
})
export class MdManufacturingPlanRoutingApprovalsComponent extends MdManufacturingPlanRoutingCommonController implements OnInit, OnDestroy {
    domain: MdManufacturingPlanDomain;
    angularDataService: AngularDataService;
    isScreenReadOnly: boolean;
    continueWithoutSaving: any;
    mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent;
    messageDialogBoxService: MessageDialogBoxService;
    thisContext: any;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    planAccessType: string;

    constructor(mdManufacturingPlanRoutingApprovalsService : MdManufacturingPlanRoutingApprovalsService, angularDataService : AngularDataService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent, mfgRoutingDomain: MdManufacturingPlanRoutingDomain, public notificationService: NotificationService, private router: Router) {
        super("MdManufacturingPlanRoutingApprovals", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, mfgRoutingDomain);
        this.domain = mdManufacturingPlanDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.angularDataService = angularDataService;
        this.mdManufactruingPlanRoutingComponent = mdManufactruingPlanRoutingComponent;
        super.activate();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.domain.routeScreenReadOnly = false;
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";

        if ( this.userData.menuAccessMap.MDfrmRouting953?.accessType == "V" || !this.userData.menuAccessMap.MDfrmRouting953 ||
                !this.domain.ifMfgPlanLatest() || this.planAccessType != 'E') {
            this.domain.routeScreenReadOnly = true;
        }
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I';
        } else {
            this.domain.routeScreenReadOnly = true;
        }

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "SET_SCREEN_VIEW_ONLY", () => {
            this.isScreenReadOnly = true;
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getCurrentState()]), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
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

        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.lockStatusCheck(this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
        }
    }

    canAddToPlan(): boolean {
        return this.domain.findRoutingStart && !objectIsEmpty(this.domain.routingData.gRouteCode) && 
            this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    refreshParentData() {
        this.mdManufactruingPlanRoutingComponent.getManufacturingPlanRouteCodeData();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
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

