// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {StateParams, UIRouter} from '@uirouter/angular';
import { TraceElementStatusQueryService } from './traceElementStatusQuery.service';
import {TraceElementStatusDomain} from '../traceElementStatus.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { PartCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
	selector: 'trace-element-status-query',
	templateUrl: './traceElementStatusQuery.html'
  })
export class TraceElementStatusQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceElementStatusQueryService: TraceElementStatusQueryService;
    dataService: DataService;
    vari: any[];
    domain: TraceElementStatusDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    stateParams: StateParams;

    fldType : string;
    operationFindFormParams: any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }

    operationFindFormComponent= new LazyLoadedChildHelper<OperationFindFormComponent>();;
    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(e: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(e);
    }

    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set LocationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(e);
    }

    reassigneeFindForm  = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
         this.reassigneeFindForm.componentSetter(element);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(e: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(e);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(element);
    }

    constructor(traceElementStatusQueryService: TraceElementStatusQueryService, 
            traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService) {
        super("traceElementStatusQuery", tipSharedService.dataService, tipSharedService.uiRouter, traceElementStatusDomain, tipSharedService);
        
        this.traceElementStatusQueryService = traceElementStatusQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = traceElementStatusDomain;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        var self = this;

        // $scope.checkBoxToggled = function (e) { //TODO
        //     $log.info(e);
        //     if (e.value == undefined) {
        //         /**
        //          * Return - in this case, else we get into a loop
        //          *  and go out of stack.
        //          */
        //         return;
        //     }
        //     if (e.previousValue) {
        //         /** Handles the case when the previous value is true */
        //         $("#" + e.element.context.id).dxCheckBox({
        //             "value": false
        //         });
        //     } else {
        //         if (e.previousValue === false) {
        //             /** Handles the case when the previous value is defined and is false */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": undefined
        //             });
        //         } else {
        //             /** Handles the case when the previous value is undefined */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": true
        //             });
        //         }
        //     }
        // };

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            this.vari = this.dataService.returnLanguage();
        });

        if (!this.tipSharedService.rootScope.previousState.includes('traceelementstatus')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.originalGridData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        let params = {
            "businessUnit":        this.userData.businessUnit,
            "partNumber":          this.domain.queryData.partNumber,
            "serialNumber":        this.domain.queryData.serialNumber,
            "workOrder":           this.domain.queryData.workOrder,
            "partRevision":        this.domain.queryData.partRevision,
            "lastOperation":       this.domain.queryData.lastOperation,
            "stepOrder":           this.domain.queryData.stepOrder,
            "subStepOrder":        this.domain.queryData.subStepOrder,
            "insp":                this.domain.queryData.insp == true ? "T" : (this.domain.queryData.insp == false) ? "F" : undefined,
            "manuf":               this.domain.queryData.manuf == true ? "T" : (this.domain.queryData.manuf == false) ? "F" : undefined,
            "osp":                 this.domain.queryData.osp == true ? "T" : (this.domain.queryData.osp == false) ? "F" : undefined,
            "passOrFail":          this.domain.queryData.passOrFail,
            "nextOperation":       this.domain.queryData.nextOperation,
            "nextOpStepOrder":     this.domain.queryData.nextOpStepOrder,
            "nextOpSubStepOrder":  this.domain.queryData.nextOpSubStepOrder,
            "factoryCode":         this.domain.queryData.factoryCode,
            "locationCode":        this.domain.queryData.locationCode,
            "operator":            this.domain.queryData.operator,
            "ncSeqNumber":         this.domain.queryData.ncSeqNumber,
            "workCenter":          this.domain.queryData.workCenter,
            "engineering":         this.domain.queryData.engineering,
            "manufacturing":       this.domain.queryData.manufacturing,
            "phatom":              this.domain.queryData.phatom,
            "dateCode":            this.domain.queryData.dateCode,
            "lotCode":             this.domain.queryData.lotCode,
            "heatCode":            this.domain.queryData.heatCode,
            "traceCode":           this.domain.queryData.traceCode,
            "project":             this.domain.queryData.project,
            "routeTempUsed":       this.domain.queryData.routeTempUsed,
            "routeTempRev":        this.domain.queryData.routeTempRev,
            "workOrderStatus":     this.domain.queryData.workOrderStatus,
            "priority":            this.domain.queryData.priority,
            "planner":             this.domain.queryData.planner,
            "dateOfOperationFrom": this.domain.queryData.dateOfOperationFrom ? dateToFrmtDate(this.domain.queryData.dateOfOperationFrom) : this.domain.queryData.dateOfOperationFrom,
            "dateOfOperationTo":   this.domain.queryData.dateOfOperationTo ? dateToFrmtDate(this.domain.queryData.dateOfOperationTo) : this.domain.queryData.dateOfOperationTo,
            "dateReleasedFrom":    this.domain.queryData.dateReleasedFrom ? dateToFrmtDate(this.domain.queryData.dateReleasedFrom) : this.domain.queryData.dateReleasedFrom,
            "dateReleasedTo":      this.domain.queryData.dateReleasedTo ? dateToFrmtDate(this.domain.queryData.dateReleasedTo) : this.domain.queryData.dateReleasedTo,
            "dateCompSchedFrom":   this.domain.queryData.dateCompSchedFrom ? dateToFrmtDate(this.domain.queryData.dateCompSchedFrom) : this.domain.queryData.dateCompSchedFrom,
            "dateCompSchedTo":     this.domain.queryData.dateCompSchedTo ? dateToFrmtDate(this.domain.queryData.dateCompSchedTo) : this.domain.queryData.dateCompSchedTo,
        };
        this.traceElementStatusQueryService.getTraceElementStatusQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.traceElementStatusList || [];
                this.domain.currentRecordIndex = -1;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
        // Add your query logic here

        // Use following method to navigate to list tab
        
    }

    initializeVariables() {
        this.domain.queryData.serialNumber = "";
        this.domain.queryData.partNumber = "";
        this.domain.queryData.workOrder = "";
        this.domain.queryData.partRevision = null;
        this.domain.queryData.lastOperation = null;
        this.domain.queryData.stepOrder = null;
        this.domain.queryData.subStepOrder = null;
        this.domain.queryData.insp = undefined;
        this.domain.queryData.manuf = undefined;
        this.domain.queryData.osp = undefined;
        this.domain.queryData.passOrFail = "";
        this.domain.queryData.nextOperation = "";
        this.domain.queryData.nextOpStepOrder = "";
        this.domain.queryData.nextOpSubStepOrder = "";
        this.domain.queryData.factoryCode = "";
        this.domain.queryData.locationCode = "";
        this.domain.queryData.operator = "";
        this.domain.queryData.dateOfOperationFrom = null;
        this.domain.queryData.dateOfOperationTo = null;
        this.domain.queryData.ncSeqNumber = "";
        this.domain.queryData.workCenter = "";
        this.domain.queryData.engineering = "F";
        this.domain.queryData.manufacturing = "F";
        this.domain.queryData.phatom = "F";
        this.domain.queryData.dateCode = "";
        this.domain.queryData.lotCode = "";
        this.domain.queryData.heatCode = "";
        this.domain.queryData.traceCode = "";
        this.domain.queryData.project = "";
        this.domain.queryData.routeTempUsed = "";
        this.domain.queryData.routeTempRev = null;
        this.domain.queryData.planner = "";
        this.domain.queryData.dateReleasedFrom = null;
        this.domain.queryData.dateReleasedTo = null;
        this.domain.queryData.dateCompSchedFrom = null;
        this.domain.queryData.dateCompSchedTo = null;
        this.domain.queryData.workOrderStatus = "";
        this.domain.queryData.priority = "";
        this.initializeWorkOrderStatuseLists(); //TODO
    }

    clearScreen() {
        this.initializeVariables();
    }
    
    openPartNumberFindFormModal() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.partNumber = selectedRows[0].partNumber;
        }
    }
    
    openWorkOrderFindFormModal() {
        this.workOrderFindFormComponent.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent'); //TODO
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.workOrder = selectedListRow.workOrder;
        }
    }
 
    openOperationFindFormModal(fld: string) {
        this.fldType = fld;
        this.operationFindFormParams = {"appliesTo": []}
        this.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    selectOperationFind(selectedListRows: OperationFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldType == "LO") {
                this.domain.queryData.lastOperation = selectedListRows[0].operationCode;
            } else if (this.fldType == "NO") {
                this.domain.queryData.nextOperation = selectedListRows[0].operationCode;
            }
        }
    }
 
    openFactoryFindFormModal() {
        this.factoryFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
        }
    }
 
    openLocationFindFormModal() {
        this.locationFindForm.loadComponent()
        .then(element => {
            element.showFindForm({ "moduleType": "SN" },false);
        });
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.locationCode = selectedRows[0].locateCode;
        }
    }
 
    openWorkCenterFindFormModal() {
        this.workCenterFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    workCenterFindFormGridClickOK(selectedListRow: GWorkCenter[]) {
        if (selectedListRow) {
            this.domain.queryData.workCenter = selectedListRow[0].workCenter;
        }
    }
 
    openPersonApprovalGroupModalScreen() {
        this.reassigneeFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false);
        });
    }

    approvalGroupClickOk(fldData: string) {
        if (fldData) {
            this.domain.queryData.operator = fldData;
        }
    }
 
    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.project = selectedRows[0].project;
            this.domain.queryData.contract = selectedRows[0].contract;
            this.domain.queryData.priority = selectedRows[0].priorityRating;
        }
    }
 
    openRouteCodeFindFormModal() {
        this.routeCodeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedListRow: RouteCodeFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.routeTempUsed = selectedListRow[0].routeCode;
            this.domain.queryData.routeTempRev = selectedListRow[0].routeRev;
        }
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }
}
