// // LINT_TAG D0C3549F19653F42FD8A0C79E86A413B3112A1F9F8ACB8236F5D8615DA0DF461
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from '../../../common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { SpecificInstructionQueryService } from './specificInstructionQuery.service';
import { SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { SpecificInstructionComponent } from '../specificInstruction.component';
import { PartNumberFindFormComponent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { RouteCodeFindFormComponent } from '../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';

@Component({
	selector: 'specific-instruction-query',
    templateUrl: './specificInstructionQuery.html'
})
export class SpecificInstructionQueryComponent extends BaseComponentController implements OnInit, OnDestroy {
    specificInstructionQueryService: SpecificInstructionQueryService;
    domain: SpecificInstructionDomain;
    angularDataService: AngularDataService;
    tipSharedService: TipSharedService;
    uiRouter: UIRouter;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    specificInstructionComponent: SpecificInstructionComponent;
    specificInstructionQuery: any;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild(RouteCodeFindFormComponent) routeCodeFindFormComponent : RouteCodeFindFormComponent;
    findFormParams: any;

    constructor(specificInstructionQueryService: SpecificInstructionQueryService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdManufactruingPlanDomain : MdManufacturingPlanDomain, specificInstructionComponent: SpecificInstructionComponent){
        super("specificinstructionquery", angularDataService, uiRouter, specificInstructionDomain,  tipSharedService);
            super.activate();
            this.specificInstructionQueryService = specificInstructionQueryService;
            this.angularDataService = angularDataService;
            this.angularDataService = angularDataService;
            this.uiRouter = uiRouter;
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
            this.specificInstructionComponent = specificInstructionComponent;
            this.mdManufacturingPlanDomain = mdManufactruingPlanDomain;
            let self = this;

        if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
        } else if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

         this.initializeVariables();
        if (this.uiRouter.globals.params.operationCode) {
            this.specificInstructionQuery.operationCode = this.uiRouter.globals.params.operationCode;
            this.domain.operationCodeToUse = this.uiRouter.globals.params.operationCode;
            this.performQuery(true);
        } else {
            this.domain.operationCodeToUse = null;
        }

        this.specificInstructionComponent.setCurrentOpFilter(false);

        this.domain.createNewDisable = !this.canCreateSpecificInstruction();

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            self.domain.clearDomain();
            self.specificInstructionComponent.getOperationStepsOfRoutingUnderMFGPlan();
        });

        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            self.specificInstructionComponent.broadCastToRefreshSpecList();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_SPECIFIC_INSTRUCTION', () => {
            self.domain.createNewRecord = true;
            this.uiRouter.stateService.go(self.specificInstructionComponent.urlNavigateToDetails);
        });

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            if (self.domain.showCurrentOperationSelected == false) {
                this.uiRouter.stateService.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
            }
        });

     }

    ngOnDestroy(): void {
        super.onDestroy();
    }
  
    ngOnInit(): void {
        super.onInit(); 
    }  

    initializeVariables() {
        this.specificInstructionQuery = {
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
            (this.specificInstructionComponent.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.specificInstructionComponent.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.specificInstructionComponent.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        );
    }

    performQuery(fromOperationScreen?) {
        if (this.specificInstructionQuery.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.specificInstructionQuery.workOrder);
        }
        if (this.specificInstructionQuery.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.specificInstructionQuery.partNumber);
        }
        let params = {
            "operationCode": this.specificInstructionQuery.operationCode,
            "stepOrder":     this.specificInstructionQuery.stepOrder,
            "subStepOrder":  this.specificInstructionQuery.subStepOrder,
            "partNumber":    this.specificInstructionQuery.partNumber,
            "partRevision":  this.specificInstructionQuery.partRevision,
            "workOrder":     this.specificInstructionQuery.workOrder,
            "routeCode":     this.specificInstructionQuery.routeCode,
            "routeNumber":   this.specificInstructionQuery.routeNumber,
            "rStatus":       this.specificInstructionQuery.activeRecords == true ? "A" : (this.specificInstructionQuery.activeRecords == false ? "I" : this.specificInstructionQuery.activeRecords),
            "businessUnit":  this.userData.businessUnit,
            "planNumber":    this.specificInstructionQuery.planNumber,
            "queryLbu":      this.domain.usingChildren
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
                this.domain.activeRecords = this.specificInstructionQuery.activeRecords;
                this.domain.firstLoad = true;
                if (this.domain.specificInstructionGridData.length == 1) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.domain.specificInstructionGridData[0];
                    if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
                        this.uiRouter.stateService.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                    } else {
                        this.uiRouter.stateService.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                    }
                } else if (this.domain.specificInstructionGridData.length > 1 || (this.domain.specificInstructionGridData.length == 0 && !fromOperationScreen)) {
                    if (this.domain.specificInstructionGridData.length > 1) {
                        this.specificInstructionComponent.setRecord(this.domain.specificInstructionGridData[0]);
                    }
                    if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
                        this.uiRouter.stateService.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist');
                    } else {
                        this.uiRouter.stateService.go('app.codemaintenance.specificinstruction.specificinstructionlist');
                    }
                } else if (this.domain.specificInstructionGridData.length == 0 && fromOperationScreen) {
                    let stateParams = {
                        "invokeCreateNew": true,
                        "initialValues":   {
                            "operationCode": this.specificInstructionQuery.operationCode
                        }
                    };
                    if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
                        this.uiRouter.stateService.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                    } else {
                        this.uiRouter.stateService.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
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
            this.specificInstructionQuery.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openRouteCodeFindForm() {
        //showModal("#routeCodeQuery");
        this.routeCodeFindFormComponent.showFindForm();
    }

    routeCodeFindFormGridClickOK(routeCode) {
        hideModal("#routeCodeQuery");
        this.specificInstructionQuery.routeCode = routeCode.routeCode;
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
        this.specificInstructionQuery.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        //showModal("#WorkOrderFind");
        this.workOrderFindFormComponent.showFindForm();
    }

    selectWorkOrderFind ( selectedRow ) {
        hideModal("#WorkOrderFind");
        this.specificInstructionQuery.workOrder = selectedRow.workOrder;
    }
}
