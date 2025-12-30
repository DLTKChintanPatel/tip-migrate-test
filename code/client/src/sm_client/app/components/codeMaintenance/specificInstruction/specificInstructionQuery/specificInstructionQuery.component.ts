import { Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { SpecificInstructionQueryService } from './specificInstructionQuery.service';
import { SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { SpecificInstructionListService } from '../specificInstructionList/specificInstructionList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'specific-instruction-query',
    templateUrl: './specificInstructionQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        RouteCodeFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class SpecificInstructionQueryComponent extends SpecificInstructionCommonController implements OnInit, OnDestroy {
    specificInstructionQueryService: SpecificInstructionQueryService;
    domain: SpecificInstructionDomain;
    angularDataService: AngularDataService;
    tipSharedService: TipSharedService;
    navigationService: NavigationService;
    partNumberMRUValues = signal<string[]>([]);
    workOrderMRUValues = signal<string[]>([]);
    // operationStepsGridContainer - inherited from SpecificInstructionCommonController
    // operationStepsGridGenericName - inherited from SpecificInstructionCommonController
    // operationStepsGridConfig - inherited from SpecificInstructionCommonController
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    partNumberFindFormComponent = viewChild(PartNumberFindFormComponent);
    operationFindFormComponent = viewChild(OperationFindFormComponent);
    workOrderFindFormComponent = viewChild(WorkOrderFindFormComponent);
    routeCodeFindFormComponent = viewChild(RouteCodeFindFormComponent);
    findFormParams: any;

    constructor(specificInstructionQueryService: SpecificInstructionQueryService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanDomain : MdManufacturingPlanDomain, specificInstructionListService: SpecificInstructionListService, public notificationService: NotificationService, router: Router){
        super("specificinstructionquery", angularDataService, specificInstructionDomain,navigationService, tipSharedService, mdManufactruingPlanDomain, specificInstructionListService, notificationService, router);
            super.activate();
            this.specificInstructionQueryService = specificInstructionQueryService;
            this.angularDataService = angularDataService;
            this.navigationService = navigationService;
            this.tipSharedService = tipSharedService;
            this.domain = specificInstructionDomain;
            this.domain.saveDataDisable.set(true);
            this.domain.createNewDisable.set(true);
            this.domain.deleteDisable.set(true);
            this.domain.isCopyHeaderDisable.set(true);
            this.domain.reactivateDisable.set(true);
            this.domain.auditTrailDisable.set(true);
            this.domain.isCreatingNewSpecificInstruction.set(false);
            this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
            this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));
            this.mdManufacturingPlanDomain = mdManufactruingPlanDomain;
            this.initializeVariables();
           // this.domain.specificInstructionQuery = {};

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
  
    ngOnInit(): void {
        super.onInit();

        if (this.navigationService.getCurrentParams().operationCode) {
            const query = this.domain.specificInstructionQuery();
            query.operationCode = this.navigationService.getCurrentParams().operationCode;
            this.domain.specificInstructionQuery.set(query);
            this.domain.operationCodeToUse.set(this.navigationService.getCurrentParams().operationCode);
            this.performQuery(true);
            // Clear operationCode param after using it to prevent persistence on tab navigation
            // No null check needed - if we're in this block, currentStateParams.operationCode exists
            this.tipSharedService.stateInfoService.stateInfo.currentStateParams.operationCode = undefined;
        } else {
            this.domain.operationCodeToUse.set(null);
        }

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            if (this.domain.showCurrentOperationSelected() == false) {
                this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});
            }
        });

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
                this.initializeVariables();
            }
        } else if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/codemaintenance/specificinstruction")) {
            this.domain.clearDomain();
            this.initializeVariables();
        }

        this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());

        this.setCurrentOpFilter(false);

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
            this.getSpecificInstructionForPlan("Query",this);
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
        });

        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            this.broadCastToRefreshSpecList();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord.set(true);
            this.navigate([this.urlNavigateToDetails()], {});
        });
    }

    updateQueryField(field: string, value: any): void {
        this.domain.specificInstructionQuery.update(q => ({ ...q, [field]: value }));
    }

    performPostNavigationOperationOnMfgPlan() {
        this.domain.clearDomain();
        this.getOperationStepsOfRoutingUnderMFGPlan();
    }

    initializeVariables() {
        this.domain.specificInstructionQuery.set({
            "activeRecords": true
        });
        this.domain.usingChildren.set(false);
    }

    clear() {
        this.initializeVariables();
    }

    operationCodeSet() {

    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType() != 'E' ||
            lodash.get(this.domain.currentSelectedSpecificInstructionRecord(), 'RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan() && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan() && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan() && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        );
    }

    performQuery(fromOperationScreen?) {
        const query = this.domain.specificInstructionQuery();
        if (query.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', query.workOrder);
        }
        if (query.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', query.partNumber);
        }
        let params = {
            "operationCode": query.operationCode,
            "stepOrder":     query.stepOrder,
            "subStepOrder":  query.subStepOrder,
            "partNumber":    query.partNumber,
            "partRevision":  query.partRevision,
            "workOrder":     query.workOrder,
            "routeCode":     query.routeCode,
            "routeNumber":   query.routeNumber,
            "rStatus":       query.activeRecords == true ? "A" : (query.activeRecords == false ? "I" : query.activeRecords),
            "businessUnit":  this.userData.businessUnit,
            "planNumber":    query.planNumber,
            "queryLbu":      this.domain.usingChildren(),
            "specInstSn":    query.specInstSn
        };

        this.specificInstructionQueryService.getSpecificInstructionQueryResult(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#specificInstructionQueryWarningModal");
            } else {
                this.domain.isListCreatedOutsideOfPlan.set(true);
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData.set(data.specificInstructionList);
                    this.domain.currentRecordIndex.set(0);
                } else {
                    this.domain.specificInstructionGridData.set([]);
                }
                this.domain.activeRecords.set(query.activeRecords);
                this.domain.firstLoad.set(true);
                const gridData = this.domain.specificInstructionGridData();
                if (gridData.length == 1) {
                    this.domain.currentSelectedSpecificInstructionRecord.set(gridData[0]);
                    this.domain.currentSpecificInstructionGridResults.set(lodash.cloneDeep(gridData));
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails'], {});
                    } else {
                        this.navigate(['/app/codemaintenance/specificinstruction/specificinstructiondetails'], {});
                    }
                } else if (gridData.length > 1 || (gridData.length == 0 && !fromOperationScreen)) {
                    if (gridData.length > 1) {
                        this.setRecord(gridData[0], true);
                    }
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});
                    } else {
                        this.navigate(['/app/codemaintenance/specificinstruction/specificinstructionlist'], {});
                    }
                } else if (gridData.length == 0 && fromOperationScreen) {
                    let stateParams = {
                        "invokeCreateNew": true,
                        "initialValues":   {
                            "operationCode": query.operationCode
                        }
                    };
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails'], {});
                    } else {
                        this.navigate(['/app/codemaintenance/specificinstruction/specificinstructiondetails'], {});
                    }
                }
            }
        });
    }

    openPartNumber() {
        this.partNumberFindFormComponent()?.showFindForm();
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        hideModal("#partNumberQuery");
        if (partNumberSelectedRows.length > 0) {
            const query = this.domain.specificInstructionQuery();
            query.partNumber = partNumberSelectedRows[0].partNumber;
            this.domain.specificInstructionQuery.set(query);
        }
    }

    openRouteCodeFindForm() {
        //showModal("#routeCodeQuery");
        this.routeCodeFindFormComponent()?.showFindForm();
    }

    routeCodeFindFormGridClickOK(routeCode) {
        hideModal("#routeCodeQuery");
        if(routeCode != null && routeCode.length > 0) {
            const query = this.domain.specificInstructionQuery();
            query.routeCode = routeCode[0].routeCode;
            this.domain.specificInstructionQuery.set(query);
        }
    }

    openOperationFindForm() {
        this.findFormParams = {};
        this.findFormParams.appliesTo = [];
        this.findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
       // showModal("#OperationFind");
        this.operationFindFormComponent()?.showFindForm();
    }

    operationFindFormGridClickOK(selectRow) {
        hideModal("#OperationFind");
        const query = this.domain.specificInstructionQuery();
        query.operationCode = selectRow[0].operationCode;
        this.domain.specificInstructionQuery.set(query);
    }

    openWorkOrderFindForm () {
        //showModal("#WorkOrderFind");
        this.workOrderFindFormComponent()?.showFindForm();
    }

    selectWorkOrderFind ( selectedRow ) {
        hideModal("#WorkOrderFind");
        const query = this.domain.specificInstructionQuery();
        query.workOrder = selectedRow.workOrder;
        this.domain.specificInstructionQuery.set(query);
    }

}
