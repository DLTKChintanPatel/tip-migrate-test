'use strict';
import { Component, OnDestroy, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { SpecificInstructionDomain } from '../specificInstruction.domain';
import { SpecificInstructionApprovalsService } from './specificInstructionApprovals.service';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { SpecificInstructionListService } from '../specificInstructionList/specificInstructionList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';
@Component({
	selector: 'specific-instruction-approvals',
    templateUrl: './specificInstructionApprovals.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericApprovalComponent
    ]
})
export class SpecificInstructionApprovalsComponent extends SpecificInstructionCommonController implements OnInit, OnDestroy {
    specificInstructionApprovalsService: SpecificInstructionApprovalsService;
    domain: SpecificInstructionDomain;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    screenIsViewOnly = signal<boolean>(false);
    isFromMfgPlan = signal<any>(null);
   
    constructor(specificInstructionApprovalsService: SpecificInstructionApprovalsService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, navigationService: NavigationService, specificInstrucionListService: SpecificInstructionListService, public notificationService: NotificationService, router: Router) {
        super("specificInstructionApprovals", angularDataService,  specificInstructionDomain, navigationService, tipSharedService, mdManufacturingPlanDomain, specificInstrucionListService, notificationService, router);
        super.activate();
        this.specificInstructionApprovalsService = specificInstructionApprovalsService;
        this.domain = specificInstructionDomain;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        let self = this;

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_CHANGED', () => {
            setTimeout(() => {
                this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
            }, 0);
            self.viewOnlyCheck();
            if (self.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn) {
                self.lockStatusCheck(self.domain.currentSelectedSpecificInstructionRecord().specInstSn, self.notificationService, self.domain);
            }
        });
        this.viewOnlyCheck();
        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            self.broadCastToRefreshSpecList();
        });

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            if (self.domain.showCurrentOperationSelected() == false) {
                this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});
            }
        });
        
        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan(self);
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan(self);
            this.getSpecificInstructionForPlan("Approvals");
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.screenIsViewOnly.set(true);
            this.viewOnlyCheck();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

    }

    ngOnInit(): void {
        super.onInit();
        if (this.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn > 0) {
            this.lockStatusCheck(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.notificationService, this.domain);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    performPostNavigationOperationOnMfgPlan(self: any) {
        self.getOperationStepsOfRoutingUnderMFGPlan();
    }

    viewOnlyCheck() {
        this.domain.accessType.set(this.userData.menuAccessMap.SFEfrmSnSpecInstruct828.accessType);
        if (this.domain.currentSelectedSpecificInstructionRecord().RStatus == "I"
        || this.domain.currentSelectedSpecificInstructionRecord().businessUnit != this.userData.businessUnit
        || this.domain.accessType() == "V" || !this.domain.accessType() || !this.canEditSpecInst() || this.screenIsViewOnly() || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly.set(true);
        };

    }

    setPlanApprovalType(specInst) {
        if (specInst && this.isFromMfgPlan()) {
            specInst.planningApprovalType = lodash.get(this, "mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType", null);
        }
    }

    refreshSpecInstData(newSnSpecInst) {
        this.setPlanApprovalType(newSnSpecInst);
        const currentRecord = this.domain.currentSelectedSpecificInstructionRecord();
        lodash.merge(currentRecord, newSnSpecInst);
        this.domain.currentSelectedSpecificInstructionRecord.set(currentRecord);
        this.domain.originalSpecificInstructionData.set(newSnSpecInst);
        if (this.domain.specificInstructionGridData() && newSnSpecInst) {
            const gridData = this.domain.specificInstructionGridData();
            gridData.forEach(instruction => {
                if (instruction && instruction.specInstSn == newSnSpecInst.specInstSn && instruction.businessUnit == newSnSpecInst.businessUnit) {
                    lodash.merge(instruction, newSnSpecInst);
                }
            });
            this.domain.specificInstructionGridData.set(gridData);
        }
        setTimeout(() => {
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        }, 0);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn) {
                    this.unsubscribeRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.notificationService, this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if(this.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.notificationService, this.domain);
                }
                break;
        }
        return true;
    }
}

