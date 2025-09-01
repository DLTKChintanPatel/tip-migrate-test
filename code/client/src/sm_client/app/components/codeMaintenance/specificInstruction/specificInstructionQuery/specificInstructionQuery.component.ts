// // LINT_TAG D0C3549F19653F42FD8A0C79E86A413B3112A1F9F8ACB8236F5D8615DA0DF461
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
;
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { SpecificInstructionQueryService } from './specificInstructionQuery.service';
import { SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SpecificInstructionComponent } from '../specificInstruction.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { SpecificInstructionListService } from '../specificInstructionList/specificInstructionList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'specific-instruction-query',
    templateUrl: './specificInstructionQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        GridComponent,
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
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    operationStepsGridContainer: string;
    operationStepsGridGenericName: string;
    operationStepsGridConfig: any;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild(RouteCodeFindFormComponent) routeCodeFindFormComponent : RouteCodeFindFormComponent;
    findFormParams: any;

    constructor(specificInstructionQueryService: SpecificInstructionQueryService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanDomain : MdManufacturingPlanDomain, specificInstructionListService: SpecificInstructionListService, public notificationService: NotificationService, private router: Router){
        super("specificinstructionquery", angularDataService, specificInstructionDomain,navigationService, tipSharedService, mdManufactruingPlanDomain, specificInstructionListService, notificationService);
            super.activate();
            this.specificInstructionQueryService = specificInstructionQueryService;
            this.angularDataService = angularDataService;
            this.navigationService = navigationService;
            this.tipSharedService = tipSharedService;
            this.domain = specificInstructionDomain;
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.isCopyHeaderDisable = true;
            this.domain.reactivateDisable = true;
            this.domain.auditTrailDisable = true;
            this.domain.isCreatingNewSpecificInstruction = false;
            this.vari = this.angularDataService.returnLanguage();
            this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
            this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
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
            this.domain.specificInstructionQuery.operationCode = this.navigationService.getCurrentParams().operationCode;
            this.domain.operationCodeToUse = this.navigationService.getCurrentParams().operationCode;
            this.performQuery(true);
        } else {
            this.domain.operationCodeToUse = null;
        }

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            if (this.domain.showCurrentOperationSelected == false) {
                this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist')]));
            }
        });

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
                this.initializeVariables();
            }
        } else if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
            this.initializeVariables();
        }

        this.domain.createNewDisable = !this.canCreateSpecificInstruction();

        this.setCurrentOpFilter(false);

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
            this.getSpecificInstructionForPlan("Query",this);
        });

        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            this.broadCastToRefreshSpecList();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord = true;
            this.router.navigate([this.navigationService.getRouteForState(this.urlNavigateToDetails)]);
        });
    }  

    performPostNavigationOperationOnMfgPlan() {
        this.domain.clearDomain();
        this.getOperationStepsOfRoutingUnderMFGPlan();
    }

    initializeVariables() {
        this.domain.specificInstructionQuery = {
            "activeRecords": true
        };
        this.domain.usingChildren = false;
    }

    clear() {
        this.initializeVariables();
    }

    operationCodeSet() {

    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        );
    }

    performQuery(fromOperationScreen?) {
        if (this.domain.specificInstructionQuery.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.specificInstructionQuery.workOrder);
        }
        if (this.domain.specificInstructionQuery.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.specificInstructionQuery.partNumber);
        }
        let params = {
            "operationCode": this.domain.specificInstructionQuery.operationCode,
            "stepOrder":     this.domain.specificInstructionQuery.stepOrder,
            "subStepOrder":  this.domain.specificInstructionQuery.subStepOrder,
            "partNumber":    this.domain.specificInstructionQuery.partNumber,
            "partRevision":  this.domain.specificInstructionQuery.partRevision,
            "workOrder":     this.domain.specificInstructionQuery.workOrder,
            "routeCode":     this.domain.specificInstructionQuery.routeCode,
            "routeNumber":   this.domain.specificInstructionQuery.routeNumber,
            "rStatus":       this.domain.specificInstructionQuery.activeRecords == true ? "A" : (this.domain.specificInstructionQuery.activeRecords == false ? "I" : this.domain.specificInstructionQuery.activeRecords),
            "businessUnit":  this.userData.businessUnit,
            "planNumber":    this.domain.specificInstructionQuery.planNumber,
            "queryLbu":      this.domain.usingChildren,
            "specInstSn":    this.domain.specificInstructionQuery.specInstSn
        };

        this.specificInstructionQueryService.getSpecificInstructionQueryResult(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#specificInstructionQueryWarningModal");
            } else {
                this.domain.isListCreatedOutsideOfPlan = true;
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                    this.domain.currentRecordIndex = 0;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.domain.activeRecords = this.domain.specificInstructionQuery.activeRecords;
                this.domain.firstLoad = true;
                if (this.domain.specificInstructionGridData.length == 1) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.domain.specificInstructionGridData[0];
                    this.domain.currentSpecificInstructionGridResults = lodash.cloneDeep(this.domain.specificInstructionGridData);
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails')]));
                    } else {
                        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.specificinstruction.specificinstructiondetails')]));
                    }
                } else if (this.domain.specificInstructionGridData.length > 1 || (this.domain.specificInstructionGridData.length == 0 && !fromOperationScreen)) {
                    if (this.domain.specificInstructionGridData.length > 1) {
                        this.setRecord(this.domain.specificInstructionGridData[0], true);
                    }
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist')]));
                    } else {
                        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.specificinstruction.specificinstructionlist')]));
                    }
                } else if (this.domain.specificInstructionGridData.length == 0 && fromOperationScreen) {
                    let stateParams = {
                        "invokeCreateNew": true,
                        "initialValues":   {
                            "operationCode": this.domain.specificInstructionQuery.operationCode
                        }
                    };
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails')]));
                    } else {
                        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.specificinstruction.specificinstructiondetails')]));
                    }
                }
            }
        });
    }

    openPartNumber() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        hideModal("#partNumberQuery");
        if (partNumberSelectedRows.length > 0) {
            this.domain.specificInstructionQuery.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openRouteCodeFindForm() {
        //showModal("#routeCodeQuery");
        this.routeCodeFindFormComponent.showFindForm();
    }

    routeCodeFindFormGridClickOK(routeCode) {
        hideModal("#routeCodeQuery");
        if(routeCode != null && routeCode.length > 0) {
            this.domain.specificInstructionQuery.routeCode = routeCode[0].routeCode;
        }
    }

    openOperationFindForm() {
        this.findFormParams = {};
        this.findFormParams.appliesTo = [];
        this.findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
       // showModal("#OperationFind");
        this.operationFindFormComponent.showFindForm();
    }

    operationFindFormGridClickOK(selectRow) {
        hideModal("#OperationFind");
        this.domain.specificInstructionQuery.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        //showModal("#WorkOrderFind");
        this.workOrderFindFormComponent.showFindForm();
    }

    selectWorkOrderFind ( selectedRow ) {
        hideModal("#WorkOrderFind");
        this.domain.specificInstructionQuery.workOrder = selectedRow.workOrder;
    }

}
