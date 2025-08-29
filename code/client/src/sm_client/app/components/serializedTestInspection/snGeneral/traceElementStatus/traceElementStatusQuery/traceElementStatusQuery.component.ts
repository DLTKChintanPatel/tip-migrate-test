// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceElementStatusQueryService } from './traceElementStatusQuery.service';
import {TraceElementStatusDomain} from '../traceElementStatus.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TraceElementStatusQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElementStatusQueryRequestDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
	selector: 'trace-element-status-query',
	templateUrl: './traceElementStatusQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        WorkCenterFindFormComponent,
        ReassigneeFindFormComponent,
        ProjectFindFormComponent,
        RouteCodeFindFormComponent
    ]
})
export class TraceElementStatusQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceElementStatusQueryService: TraceElementStatusQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TraceElementStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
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

    nextWorkCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild('nextWorkCenterFindFormComponentId') set nextWorkCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.nextWorkCenterFindFormComponent.componentSetter(e);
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
        super("traceElementStatusQuery", tipSharedService.angularDataService, tipSharedService.navigationService, traceElementStatusDomain, tipSharedService);

        this.traceElementStatusQueryService = traceElementStatusQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = traceElementStatusDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        
        if (this.domain.accessType && this.domain.accessType != "E") {
            this.domain.setViewOnly(true);
        } else {
            this.domain.setViewOnly(false);
        }
 
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            this.vari = this.angularDataService.returnLanguage();
        });

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('traceelementstatus')) {
            this.initializeVariables();
        }
        this.initializeWorkOrderStatuseLists();
        
        this.domain.setCurrentGridResults(this.domain.originalGridData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.userData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.userData.workOrder);
        }
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.workCenter);
        }
        if(this.domain.userData.nextWorkCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.nextWorkCenter);
        }
        let params: TraceElementStatusQueryRequestDTO = {
            "businessUnit":        this.userData.businessUnit,
            "partNumber":          this.domain.userData.partNumber,
            "serialNumber":        this.domain.userData.serialNumber,
            "workOrder":           this.domain.userData.workOrder,
            "partRevision":        this.domain.userData.partRevision,
            "lastOperation":       this.domain.userData.lastOperation,
            "stepOrder":           this.domain.userData.stepOrder,
            "subStepOrder":        this.domain.userData.subStepOrder,
            "insp":                this.domain.userData.insp == true ? "T" : (this.domain.userData.insp == false) ? "F" : undefined,
            "manuf":               this.domain.userData.manuf == true ? "T" : (this.domain.userData.manuf == false) ? "F" : undefined,
            "osp":                 this.domain.userData.osp == true ? "T" : (this.domain.userData.osp == false) ? "F" : undefined,
            "passOrFail":          this.domain.userData.passOrFail,
            "nextOperation":       this.domain.userData.nextOperation,
            "nextOpStepOrder":     this.domain.userData.nextOpStepOrder,
            "nextOpSubStepOrder":  this.domain.userData.nextOpSubStepOrder,
            "factoryCode":         this.domain.userData.factoryCode,
            "locationCode":        this.domain.userData.locationCode,
            "operator":            this.domain.userData.operator,
            "ncSeqNumber":         this.domain.userData.ncSeqNumber,
            "workCenter":          this.domain.userData.workCenter,
            "engineering":         this.domain.userData.engineering,
            "manufacturing":       this.domain.userData.manufacturing,
            "phatom":              this.domain.userData.phatom,
            "dateCode":            this.domain.userData.dateCode,
            "lotCode":             this.domain.userData.lotCode,
            "heatCode":            this.domain.userData.heatCode,
            "traceCode":           this.domain.userData.traceCode,
            "project":             this.domain.userData.project,
            "routeTempUsed":       this.domain.userData.routeTempUsed,
            "routeTempRev":        this.domain.userData.routeTempRev,
            "workOrderStatus":     this.domain.userData.workOrderStatus,
            "priority":            this.domain.userData.priority,
            "planner":             this.domain.userData.planner,
            "dateOfOperationFrom": this.domain.userData.dateOfOperationFrom ? dateToFrmtDate(this.domain.userData.dateOfOperationFrom) : this.domain.userData.dateOfOperationFrom,
            "dateOfOperationTo":   this.domain.userData.dateOfOperationTo ? dateToFrmtDate(this.domain.userData.dateOfOperationTo) : this.domain.userData.dateOfOperationTo,
            "dateReleasedFrom":    this.domain.userData.dateReleasedFrom ? dateToFrmtDate(this.domain.userData.dateReleasedFrom) : this.domain.userData.dateReleasedFrom,
            "dateReleasedTo":      this.domain.userData.dateReleasedTo ? dateToFrmtDate(this.domain.userData.dateReleasedTo) : this.domain.userData.dateReleasedTo,
            "dateCompSchedFrom":   this.domain.userData.dateCompSchedFrom ? dateToFrmtDate(this.domain.userData.dateCompSchedFrom) : this.domain.userData.dateCompSchedFrom,
            "dateCompSchedTo":     this.domain.userData.dateCompSchedTo ? dateToFrmtDate(this.domain.userData.dateCompSchedTo) : this.domain.userData.dateCompSchedTo,
            "nextWorkCenter":      this.domain.userData.nextWorkCenter,
        };
        this.traceElementStatusQueryService.getTraceElementStatusQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.traceElementStatusList || [];
                this.domain.currentRecordIndex = -1;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    initializeVariables() {
        this.domain.clearQueryData();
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
            this.domain.userData.partNumber = selectedRows[0].partNumber;
        }
    }
    
    openWorkOrderFindFormModal() {
        this.workOrderFindFormComponent.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent');
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.workOrder = selectedListRow.workOrder;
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
                this.domain.userData.lastOperation = selectedListRows[0].operationCode;
            } else if (this.fldType == "NO") {
                this.domain.userData.nextOperation = selectedListRows[0].operationCode;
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
            this.domain.userData.factoryCode = selectedRows[0].factoryCode;
        }
    }
 
    openLocationFindFormModal() {
        this.locationFindForm.loadComponent()
        .then(element => {
            element.showFindForm({ "moduleType": "SN" },false);
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.locationCode = selectedRows[0].locateCode;
        }
    }
 
    openWorkCenterFindFormModal() {
        this.workCenterFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.workCenter = selectedListRow[0].workCenter;
        }
    }
 
    openPersonApprovalGroupModalScreen() {
        this.reassigneeFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false);
        });
    }

    approvalGroupClickOk(fldData: string) {
        if (fldData) {
            this.domain.userData.operator = fldData;
        }
    }
 
    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.project = selectedRows[0].project;
            this.domain.userData.contract = selectedRows[0].contract;
            this.domain.userData.priority = selectedRows[0].priorityRating;
        }
    }
 
    openRouteCodeFindFormModal() {
        this.routeCodeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedListRow: RouteCodeFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.routeTempUsed = selectedListRow[0].routeCode;
            this.domain.userData.routeTempRev = selectedListRow[0].routeRev;
        }
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    openNextWorkCenterFindFormModal() {
        this.nextWorkCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }
    nextWorkCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.nextWorkCenter = selectedListRow[0].workCenter;
        }
    }
}
