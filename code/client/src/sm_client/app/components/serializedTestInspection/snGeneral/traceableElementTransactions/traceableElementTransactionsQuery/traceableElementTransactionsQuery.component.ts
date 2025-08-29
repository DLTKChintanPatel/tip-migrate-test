'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { TraceableElementTransactionsQueryService } from './traceableElementTransactionsQuery.service';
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
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
	selector: 'traceable-element-transactions-query',
	templateUrl: './traceableElementTransactionsQuery.html',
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
        NonconformanceFindFormComponent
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
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService) {
        super("traceableElementTransactionsQuery", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService);
        this.traceableElementTransactionsQueryService = traceableElementTransactionsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = traceableElementTransactionsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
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
        if (this.domain.userData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.userData.workOrder);
        }
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.workCenter);
        }
        if (this.domain.userData.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.domain.userData.ncNumber);
        }
        if (this.domain.userData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.userData.supplier);
        }
        if (this.domain.userData.prevWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.userData.prevWorkOrder);
        }
        if (this.domain.userData.component) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.component);
        }
        if(this.domain.userData.nextWorkCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.userData.nextWorkCenter);
        }
        let params:TraceElemTransactionsQueryRequestDTO = {
            "businessUnit":                this.userData.businessUnit,
            "rStatus":                     this.domain.userData.active ? "A" : "I",
            "serialNumber":                this.domain.userData.serialNumber,
            "dateCode":                    this.domain.userData.dateCode,
            "lotCode":                     this.domain.userData.lotCode,
            "heatCode":                    this.domain.userData.heatCode,
            "traceCode":                   this.domain.userData.traceCode,
            "partNumber":                  this.domain.userData.partNumber,
            "workOrder":                   this.domain.userData.workOrder,
            "prevWorkOrder":               this.domain.userData.prevWorkOrder,
            "workCenter":                  this.domain.userData.workCenter,
            "factoryCode":                 this.domain.userData.factoryCode,
            "locationCode":                this.domain.userData.locationCode,
            "toolNumber":                  this.domain.userData.toolNumber,
            "sequenceNumber":              this.domain.userData.sequenceNumber,
            "operator":                    this.domain.userData.operator,
            "queueHours":                  this.domain.userData.queueHours,
            "partRevision":                this.domain.userData.partRevision,
            "inspectionPartRevision":      this.domain.userData.inspectionPartRevision,
            "operationCode":               this.domain.userData.operationCode,
            "stepOrder":                   this.domain.userData.stepOrder,
            "subStepOrder":                this.domain.userData.subStepOrder,
            "engineering":                 this.domain.userData.engineering == true ? "T" : (this.domain.userData.engineering == false) ? "F" : undefined,
            "manufacturing":               this.domain.userData.manufacturing == true ? "T" : (this.domain.userData.manufacturing == false) ? "F" : undefined,
            "phantom":                     this.domain.userData.phantom == true ? "T" : (this.domain.userData.phantom == false) ? "F" : undefined,
            "inspection":                  this.domain.userData.inspection == true ? "T" : (this.domain.userData.inspection == false) ? "F" : undefined,
            "manuf":                       this.domain.userData.manuf == true ? "T" : (this.domain.userData.manuf == false) ? "F" : undefined,
            "osp":                         this.domain.userData.osp == true ? "T" : (this.domain.userData.osp == false) ? "F" : undefined,
            "nextOperationCode":           this.domain.userData.nextOperationCode,
            "nextOperationStepOrder":      this.domain.userData.nextOperationStepOrder,
            "nextOperationSubStepOrder":   this.domain.userData.nextOperationSubStepOrder,
            "dateOfOperationFrom":         this.domain.userData.dateOfOperationFrom ? dateToFrmtDate(this.domain.userData.dateOfOperationFrom) : this.domain.userData.dateOfOperationFrom,
            "dateOfOperationTo":           this.domain.userData.dateOfOperationTo ? dateToFrmtDate(this.domain.userData.dateOfOperationTo) : this.domain.userData.dateOfOperationTo,
            "ncNumber":                    this.domain.userData.ncNumber,
            "operatorResponsible":         this.domain.userData.operatorResponsible,
            "defectCode":                  this.domain.userData.defectCode,
            "referenceDesignator":         this.domain.userData.referenceDesignator,
            "defectQuantity":              this.domain.userData.defectQuantity,
            "component":                   this.domain.userData.component,
            "supplier":                    this.domain.userData.supplier,
            "siteCode":                    this.domain.userData.siteCode,
            "project":                     this.domain.userData.project,
            "routingTempUsed":             this.domain.userData.routingTempUsed,
            "routingTempRev":              this.domain.userData.routingTempRev,
            "planner":                     this.domain.userData.planner,
            "dateReleasedFrom":            this.domain.userData.dateReleasedFrom ? dateToFrmtDate(this.domain.userData.dateReleasedFrom) : this.domain.userData.dateReleasedFrom,
            "dateReleasedTo":              this.domain.userData.dateReleasedTo ? dateToFrmtDate(this.domain.userData.dateReleasedTo) : this.domain.userData.dateReleasedTo,
            "dateCompletionScheduledFrom": this.domain.userData.dateCompletionScheduledFrom ? dateToFrmtDate(this.domain.userData.dateCompletionScheduledFrom) : this.domain.userData.dateCompletionScheduledFrom,
            "dateCompletionScheduledTo":   this.domain.userData.dateCompletionScheduledTo ? dateToFrmtDate(this.domain.userData.dateCompletionScheduledTo) : this.domain.userData.dateCompletionScheduledTo,
            "workOrderStatus":             this.domain.userData.workOrderStatus,
            "priority":                    this.domain.userData.priority,
            "workShift":                   this.domain.userData.workShift,
            "groupNumber":                 this.domain.userData.groupNumber,
            "nextWorkCenter":              this.domain.userData.nextWorkCenter,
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
                this.domain.userData.partNumber = selectedRows[0].partNumber;
                this.fldName = "";
            } else if ( this.fldName == "COMP") {
                this.domain.userData.component = selectedRows[0].partNumber;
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
                this.domain.userData.workOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.workOrderUpdated();
            } else if ( this.fldName == "PWO") {
                this.domain.userData.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
            }
        }
    }

    workOrderUpdated () {
        if (this.domain.userData.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.domain.userData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsQueryService.getWorkOrder(params).subscribe(data => {
                if (!data.message) {
                    this.domain.userData.partNumber = data.workOrder.partNumber;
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
                this.domain.userData.operationCode = selectedListRows[0].operationCode;
                this.fldName = "";
            } else if ( this.fldName == "NOC") {
                this.domain.userData.nextOperationCode = selectedListRows[0].operationCode;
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
            this.domain.userData.locationCode = selectedRows[0].locateCode;
        }
    }

    openWorkShiftForm() {
        this.workShiftFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workShiftFindFormGridClickOK(selectedRows: WorkShiftFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.workShift = selectedRows[0].workShift;
        }
    }

    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.project = selectedRows[0].project;
            this.domain.userData.contract = selectedRows[0].contract;
            this.domain.userData.priority = selectedRows[0].priorityRating;
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.workCenter = selectedListRow[0].workCenter;
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.factoryCode = selectedRows[0].factoryCode;
        }
    }

    openRouteCodeFindFormModal() {
        this.routeCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedListRow: RouteCodeFindFormEvent) {
        if (selectedListRow) {
            this.domain.userData.routingTempUsed = selectedListRow[0].routeCode;
            this.domain.userData.routingTempRev = selectedListRow[0].routeRev;
        }
    }

    openSupplierFindFormModal() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData) {
            this.domain.userData.supplier = supplierRowData[0].supplierNumber;
        }
    }

    openPersonApprovalGroupModalScreen() {
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupClickOk(fldData: AssigneeRecordDataDTO[]) {
        if (fldData) {
            this.domain.userData.operator = fldData;
        }
    }

    openDefectCodeFindFormModal() {
        this.defectCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, {moduleType: "SN"});
        });
    }

    defectCodeFindFormGridClickOK(selectedRows: DefectCodeFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.defectCode = selectedRows[0].defectCode;
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.userData.toolNumber = rows.selectedRows[0].toolNum;
    }

    openNonconformanceFindFormModal() {
        this.nonconformanceFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
    }

    nonconformanceFindFormGridClickOK(selectedListRows: any[]) { // this findForm emits array of type any
        if (selectedListRows && selectedListRows[0].ncnumber) {
            this.domain.userData.ncNumber = selectedListRows[0].ncnumber;
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.userData && this.domain.userData.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.userData.supplier
            };
            this.traceableElementTransactionsQueryService.validateSupplier(params).subscribe(data => {
                this.domain.siteCodeList = data.siteCodeList || [];
                this.domain.userData.siteCode = "";
                if (this.domain.siteCodeList && this.domain.userData.siteCode && this.domain.siteCodeList.indexOf(this.domain.userData.siteCode) < 0) {
                    this.domain.userData.siteCode = "";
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
            this.domain.userData.nextWorkCenter = selectedListRow[0].workCenter;
        }
    }
}
