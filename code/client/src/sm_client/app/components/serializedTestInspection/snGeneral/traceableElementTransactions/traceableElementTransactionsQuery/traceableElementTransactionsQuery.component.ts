'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { TraceableElementTransactionsQueryService } from './traceableElementTransactionsQuery.service';
import {TraceableElementTransactionsDomain} from '../traceableElementTransactions.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TraceElemTransactionsQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryRequestDTO.model';
import * as lodash from 'lodash';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { WorkShiftFindFormComponent, WorkShiftFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workShiftFindForm/workShiftFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'traceable-element-transactions-query',
	templateUrl: './traceableElementTransactionsQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        LocationFindFormComponent,
        WorkShiftFindFormComponent,
        ProjectFindFormComponent,
        WorkCenterFindFormComponent,
        FactoryFindFormComponent,
        RouteCodeFindFormComponent,
        SupplierFindFormComponent,
        ReassigneeFindFormComponent,
        DefectCodeFindFormComponent,
        AssetNumberFindFormComponent,
        NonconformanceFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class TraceableElementTransactionsQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    ncNumberMRUValues: string[];
    supplierMRUValues: string[];
    fldName: string;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    lookupParams: any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
   
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(e);
    }

    workShiftFindForm = new LazyLoadedChildHelper<WorkShiftFindFormComponent>();
    @ViewChild(WorkShiftFindFormComponent) set workShiftFindFormInit(element: WorkShiftFindFormComponent) {
             this.workShiftFindForm.componentSetter(element);
    }

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }

    nextWorkCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild('nextWorkCenterFindFormComponentId') set nextWorkCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.nextWorkCenterFindFormComponent.componentSetter(e);
    }

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindFormComponent.componentSetter(element);
    }

    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindFormComponent.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        this.defectCodeFindFormComponent.componentSetter(element);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    @ViewChild(NonconformanceFindFormComponent) set nonconformanceFindFormInit(element: NonconformanceFindFormComponent) {
        this.nonconformanceFindForm.componentSetter(element);
    }

    constructor(traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService,
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, router: Router) {
        super("traceableElementTransactionsQuery", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService, router);
        this.traceableElementTransactionsQueryService = traceableElementTransactionsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = traceableElementTransactionsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;

        // Initialize objects to prevent undefined errors
        if (!this.domain.queryData) {
            this.domain.queryData = {};
        }
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmSnTransHist214?.accessType;
        if(this.domain.accessType && this.domain.accessType != "E"){
            this.domain.setViewOnly(true);
        } else {
            this.domain.setViewOnly(false);
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            this.vari = this.angularDataService.returnLanguage();
        });

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('traceableelementtransactions')) {
            this.initializeVariables();
        }
        this.initializeWorkOrderStatuseLists();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.clearQueryData();
    }

    queryData(){
        if (this.domain.queryData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        if (this.domain.queryData.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.domain.queryData.ncNumber);
        }
        if (this.domain.queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        if (this.domain.queryData.prevWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryData.prevWorkOrder);
        }
        if (this.domain.queryData.component) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.component);
        }
        if(this.domain.queryData.nextWorkCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData.nextWorkCenter);
        }
        let params:TraceElemTransactionsQueryRequestDTO = {
            "businessUnit":                this.userData.businessUnit,
            "rStatus":                     this.domain.queryData.active ? "A" : "I",
            "serialNumber":                this.domain.queryData.serialNumber,
            "dateCode":                    this.domain.queryData.dateCode,
            "lotCode":                     this.domain.queryData.lotCode,
            "heatCode":                    this.domain.queryData.heatCode,
            "traceCode":                   this.domain.queryData.traceCode,
            "partNumber":                  this.domain.queryData.partNumber,
            "workOrder":                   this.domain.queryData.workOrder,
            "prevWorkOrder":               this.domain.queryData.prevWorkOrder,
            "workCenter":                  this.domain.queryData.workCenter,
            "factoryCode":                 this.domain.queryData.factoryCode,
            "locationCode":                this.domain.queryData.locationCode,
            "toolNumber":                  this.domain.queryData.toolNumber,
            "sequenceNumber":              this.domain.queryData.sequenceNumber,
            "operator":                    this.domain.queryData.operator,
            "queueHours":                  this.domain.queryData.queueHours,
            "partRevision":                this.domain.queryData.partRevision,
            "inspectionPartRevision":      this.domain.queryData.inspectionPartRevision,
            "operationCode":               this.domain.queryData.operationCode,
            "stepOrder":                   this.domain.queryData.stepOrder,
            "subStepOrder":                this.domain.queryData.subStepOrder,
            "engineering":                 this.domain.queryData.engineering == true ? "T" : (this.domain.queryData.engineering == false) ? "F" : undefined,
            "manufacturing":               this.domain.queryData.manufacturing == true ? "T" : (this.domain.queryData.manufacturing == false) ? "F" : undefined,
            "phantom":                     this.domain.queryData.phantom == true ? "T" : (this.domain.queryData.phantom == false) ? "F" : undefined,
            "inspection":                  this.domain.queryData.inspection == true ? "T" : (this.domain.queryData.inspection == false) ? "F" : undefined,
            "manuf":                       this.domain.queryData.manuf == true ? "T" : (this.domain.queryData.manuf == false) ? "F" : undefined,
            "osp":                         this.domain.queryData.osp == true ? "T" : (this.domain.queryData.osp == false) ? "F" : undefined,
            "nextOperationCode":           this.domain.queryData.nextOperationCode,
            "nextOperationStepOrder":      this.domain.queryData.nextOperationStepOrder,
            "nextOperationSubStepOrder":   this.domain.queryData.nextOperationSubStepOrder,
            "dateOfOperationFrom":         this.domain.queryData.dateOfOperationFrom ? dateToFrmtDate(this.domain.queryData.dateOfOperationFrom) : this.domain.queryData.dateOfOperationFrom,
            "dateOfOperationTo":           this.domain.queryData.dateOfOperationTo ? dateToFrmtDate(this.domain.queryData.dateOfOperationTo) : this.domain.queryData.dateOfOperationTo,
            "ncNumber":                    this.domain.queryData.ncNumber,
            "operatorResponsible":         this.domain.queryData.operatorResponsible,
            "defectCode":                  this.domain.queryData.defectCode,
            "referenceDesignator":         this.domain.queryData.referenceDesignator,
            "defectQuantity":              this.domain.queryData.defectQuantity,
            "component":                   this.domain.queryData.component,
            "supplier":                    this.domain.queryData.supplier,
            "siteCode":                    this.domain.queryData.siteCode,
            "project":                     this.domain.queryData.project,
            "routingTempUsed":             this.domain.queryData.routingTempUsed,
            "routingTempRev":              this.domain.queryData.routingTempRev,
            "planner":                     this.domain.queryData.planner,
            "dateReleasedFrom":            this.domain.queryData.dateReleasedFrom ? dateToFrmtDate(this.domain.queryData.dateReleasedFrom) : this.domain.queryData.dateReleasedFrom,
            "dateReleasedTo":              this.domain.queryData.dateReleasedTo ? dateToFrmtDate(this.domain.queryData.dateReleasedTo) : this.domain.queryData.dateReleasedTo,
            "dateCompletionScheduledFrom": this.domain.queryData.dateCompletionScheduledFrom ? dateToFrmtDate(this.domain.queryData.dateCompletionScheduledFrom) : this.domain.queryData.dateCompletionScheduledFrom,
            "dateCompletionScheduledTo":   this.domain.queryData.dateCompletionScheduledTo ? dateToFrmtDate(this.domain.queryData.dateCompletionScheduledTo) : this.domain.queryData.dateCompletionScheduledTo,
            "workOrderStatus":             this.domain.queryData.workOrderStatus,
            "priority":                    this.domain.queryData.priority,
            "workShift":                   this.domain.queryData.workShift,
            "groupNumber":                 this.domain.queryData.groupNumber,
            "nextWorkCenter":              this.domain.queryData.nextWorkCenter,
        };
        this.traceableElementTransactionsQueryService.getTraceElemTransactionsQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.gridSettings = {};
                this.domain.originalGridData = data.traceElementTransactionsList || [];
                this.domain.currentSelectedRecord = {};
                this.domain.createNewDisable = false;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.domain.queryData.partNumber = selectedRows[0].partNumber;
                this.fldName = "";
            } else if ( this.fldName == "COMP") {
                this.domain.queryData.component = selectedRows[0].partNumber;
                this.fldName = "";
            }
        }
    }

    openWorkOrderFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent');
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.domain.queryData.workOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.workOrderUpdated();
            } else if ( this.fldName == "PWO") {
                this.domain.queryData.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
            }
        }
    }

    workOrderUpdated () {
        if (this.domain.queryData.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.domain.queryData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsQueryService.getWorkOrder(params).subscribe(data => {
                if (!data.message) {
                    this.domain.queryData.partNumber = data.workOrder.partNumber;
                }
            });
        }
    }

    openOperationFindFormModal(fldName) {
        this.fldName = fldName;
        this.lookupParams = {
            "appliesTo": []
        };
        this.operationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectedListRows: OperationFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.domain.queryData.operationCode = selectedListRows[0].operationCode;
                this.fldName = "";
            } else if ( this.fldName == "NOC") {
                this.domain.queryData.nextOperationCode = selectedListRows[0].operationCode;
                this.fldName = "";
            }
        }
    }

    openLocationFindFormModal() {
        let params = { "moduleType": "SN" };
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(params);
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.locationCode = selectedRows[0].locateCode;
        }
    }

    openWorkShiftForm() {
        this.workShiftFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workShiftFindFormGridClickOK(selectedRows: WorkShiftFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.workShift = selectedRows[0].workShift;
        }
    }

    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.project = selectedRows[0].project;
            this.domain.queryData.contract = selectedRows[0].contract;
            this.domain.queryData.priority = selectedRows[0].priorityRating;
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.workCenter = selectedListRow[0].workCenter;
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
        }
    }

    openRouteCodeFindFormModal() {
        this.routeCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedListRow: RouteCodeFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.routingTempUsed = selectedListRow[0].routeCode;
            this.domain.queryData.routingTempRev = selectedListRow[0].routeRev;
        }
    }

    openSupplierFindFormModal() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData) {
            this.domain.queryData.supplier = supplierRowData[0].supplierNumber;
        }
    }

    openPersonApprovalGroupModalScreen() {
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupClickOk(fldData: AssigneeRecordDataDTO[]) {
        if (fldData) {
            this.domain.queryData.operator = fldData;
        }
    }

    openDefectCodeFindFormModal() {
        this.defectCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, {moduleType: "SN"});
        });
    }

    defectCodeFindFormGridClickOK(selectedRows: DefectCodeFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.defectCode = selectedRows[0].defectCode;
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.queryData.toolNumber = rows.selectedRows[0].toolNum;
    }

    openNonconformanceFindFormModal() {
        this.nonconformanceFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
    }

    nonconformanceFindFormGridClickOK(selectedListRows: any[]) { // this findForm emits array of type any
        if (selectedListRows && selectedListRows[0].ncnumber) {
            this.domain.queryData.ncNumber = selectedListRows[0].ncnumber;
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryData && this.domain.queryData.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.supplier
            };
            this.traceableElementTransactionsQueryService.validateSupplier(params).subscribe(data => {
                this.domain.siteCodeList = data.siteCodeList || [];
                this.domain.queryData.siteCode = "";
                if (this.domain.siteCodeList && this.domain.queryData.siteCode && this.domain.siteCodeList.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
            });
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
            this.domain.queryData.nextWorkCenter = selectedListRow[0].workCenter;
        }
    }
}
