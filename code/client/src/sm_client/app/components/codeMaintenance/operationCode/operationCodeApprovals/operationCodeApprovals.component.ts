// LINT_TAG BF88693152831D303FA436A2F84EB33986CF42416220E4C03A7C00B94F351596
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { ChangeDetectionStrategy, Component, Inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { OperationCodeApprovalsService } from './operationCodeApprovals.service';
import { OperationCodeDomain } from '../operationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { getGridInstance, GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { OperationCodeCommonController } from '../operationCodeCommon.controller';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import BaseComponentController from '../../../baseComponent.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';

@Component({
	selector: 'operation-code-approvals',
    templateUrl: './operationCodeApprovals.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GenericApprovalComponent
    ]
})
export class OperationCodeApprovalsComponent extends OperationCodeCommonController implements OnInit, OnDestroy {
    operationCodeApprovalsService : OperationCodeApprovalsService;
    domain: OperationCodeDomain;
    angularDataService: AngularDataService;
    screenIsViewOnly = signal<boolean>(false);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    moduleName: String;

    constructor(operationCodeApprovalsService : OperationCodeApprovalsService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService : TipSharedService, public mdManufacturingPlanDomain : MdManufacturingPlanDomain, public notificationService: NotificationService, protected router: Router) {
        super("operationCodeApprovals", angularDataService, navigationService, operationcodedomain, tipSharedService, router);
        super.activate();
        //this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeApprovalsService = operationCodeApprovalsService;
        this.domain = operationcodedomain;
        this.angularDataService = angularDataService;
       // this.$scope = $scope;
        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
            this.viewOnlyCheck();
            if (this.domain?.currentSelectedOperationRecord?.goperationPk) {
                this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
            }
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.clearDomain();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
            this.navigate(["/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist"]);
        });

        this.viewOnlyCheck();
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.moduleName = this.stateParams ? this.stateParams.moduleName : null;
        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
            this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain)
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    viewOnlyCheck() {
        this.screenIsViewOnly.set(!this.domain.isRecordEditableBasedOnOpMethod());
        // ✅ FIX: Add optional chaining for OnPush timing safety
        if (this.domain.currentSelectedOperationRecord?.rstatus == "I" || this.domain.currentSelectedOperationRecord?.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord?.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
            if (!this.domain.accessType) {
                this.warningMessage = this.lang().NOT_AUTHORIZED_G_OPERATION;
                this.navigate(['error'], { "data": this.warningMessage });
            } else if (this.domain.accessType == "V") {
                this.domain.createNewDisable.set(true);
            }
        }
    }

    refreshParentData() {
        let params = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "planNumber":    this.domain.currentSelectedOperationRecord.planNumber,
            "planRevision":  this.domain.currentSelectedOperationRecord.planRevision,
            "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
        };
        this.angularDataService.getOperationCodeByPlanAndOperation(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                console.log(data.message);
            } else {
                let gOperation = data.gOperation;
                lodash.merge(this.domain.currentSelectedOperationRecord, gOperation);
                this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
            }
        });
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
        }
        return true;
    }
}


