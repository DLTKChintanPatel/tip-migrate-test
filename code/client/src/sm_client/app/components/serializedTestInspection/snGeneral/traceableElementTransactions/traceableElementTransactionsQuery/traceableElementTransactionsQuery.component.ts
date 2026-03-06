'use strict';
import { ChangeDetectionStrategy, Component, computed, effect, OnInit, OnDestroy, signal, viewChild } from '@angular/core';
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
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'traceable-element-transactions-query',
	templateUrl: './traceableElementTransactionsQuery.html',
    standalone: true,
    imports: [
        TipDateFieldComponent,
        FormsModule,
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TraceableElementTransactionsQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService;
    angularDataService: AngularDataService;
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    // Signal properties
    partNumberMRUValues = signal<string[]>([]);
    workOrderMRUValues = signal<string[]>([]);
    workCenterMRUValues = signal<string[]>([]);
    ncNumberMRUValues = signal<string[]>([]);
    supplierMRUValues = signal<string[]>([]);

    fldName: string;
    lookupParams: any;

    // ViewChild as signal
    queryComponent = viewChild<GenericCodeMaintenanceQueryComponent>(GenericCodeMaintenanceQueryComponent);

    // Lazy-loaded components
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    workShiftFindForm = new LazyLoadedChildHelper<WorkShiftFindFormComponent>();
    workShiftFindFormComponent = viewChild<WorkShiftFindFormComponent>(WorkShiftFindFormComponent);

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormComponent = viewChild<LocationFindFormComponent>(LocationFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormComponent = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);

    nextWorkCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    nextWorkCenterFindFormComponentViewChild = viewChild<WorkCenterFindFormComponent>('nextWorkCenterFindFormComponentId');

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormComponentViewChild = viewChild<FactoryFindFormComponent>(FactoryFindFormComponent);

    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormComponentViewChild = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormComponent = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    reassignFindFormComponent = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    defectCodeFindFormComponentViewChild = viewChild<DefectCodeFindFormComponent>(DefectCodeFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormComponent = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    nonconformanceFindFormComponent = viewChild<NonconformanceFindFormComponent>(NonconformanceFindFormComponent);

    constructor(traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService,
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, router: Router) {
        super("traceableElementTransactionsQuery", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService, router);
        this.traceableElementTransactionsQueryService = traceableElementTransactionsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = traceableElementTransactionsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Initialize objects to prevent undefined errors
        if (!this.domain.queryData()) {
            this.domain.queryData.set({});
        }
        // Removed UI-Router reference - replaced with NavigationService

        // Set up effects for lazy-loaded components
        effect(() => {
            const component = this.partNumberFindFormComponent();
            if (component) this.partNumberFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workOrderFindFormComponent();
            if (component) this.workOrderFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.operationFindFormComponent();
            if (component) this.operationFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workShiftFindFormComponent();
            if (component) this.workShiftFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.locationFindFormComponent();
            if (component) this.locationFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.projectFindFormComponent();
            if (component) this.projectFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.workCenterFindFormComponent();
            if (component) this.workCenterFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.nextWorkCenterFindFormComponentViewChild();
            if (component) this.nextWorkCenterFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.factoryFindFormComponentViewChild();
            if (component) this.factoryFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.routeCodeFindFormComponentViewChild();
            if (component) this.routeCodeFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.supplierFindFormComponent();
            if (component) this.supplierFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.reassignFindFormComponent();
            if (component) this.reassignFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.defectCodeFindFormComponentViewChild();
            if (component) this.defectCodeFindFormComponent.componentSetter(component);
        });

        effect(() => {
            const component = this.assetNumberFindFormComponent();
            if (component) this.assetNumberFindForm.componentSetter(component);
        });

        effect(() => {
            const component = this.nonconformanceFindFormComponent();
            if (component) this.nonconformanceFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.accessType.set(this.userData?.menuAccessMap?.SNfrmSnTransHist214?.accessType);
        if(this.domain.accessType() && this.domain.accessType() != "E"){
            this.domain.setViewOnly(true);
        } else {
            this.domain.setViewOnly(false);
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));
        this.workCenterMRUValues.set(this.angularDataService.getMRUList("workCenterMRU"));
        this.ncNumberMRUValues.set(this.angularDataService.getMRUList("ncNumberMRU"));
        this.supplierMRUValues.set(this.angularDataService.getMRUList("supplierMRU"));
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
        const queryData = this.domain.queryData();
        if (queryData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', queryData.workOrder);
        }
        if (queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', queryData.partNumber);
        }
        if (queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', queryData.workCenter);
        }
        if (queryData.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', queryData.ncNumber);
        }
        if (queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', queryData.supplier);
        }
        if (queryData.prevWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', queryData.prevWorkOrder);
        }
        if (queryData.component) {
            this.angularDataService.addMRUEntry('partNumberMRU', queryData.component);
        }
        if(queryData.nextWorkCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', queryData.nextWorkCenter);
        }
        let params:TraceElemTransactionsQueryRequestDTO = {
            "businessUnit":                this.userData.businessUnit,
            "rStatus":                     queryData.active ? "A" : "I",
            "serialNumber":                queryData.serialNumber,
            "dateCode":                    queryData.dateCode,
            "lotCode":                     queryData.lotCode,
            "heatCode":                    queryData.heatCode,
            "traceCode":                   queryData.traceCode,
            "partNumber":                  queryData.partNumber,
            "workOrder":                   queryData.workOrder,
            "prevWorkOrder":               queryData.prevWorkOrder,
            "workCenter":                  queryData.workCenter,
            "factoryCode":                 queryData.factoryCode,
            "locationCode":                queryData.locationCode,
            "toolNumber":                  queryData.toolNumber,
            "sequenceNumber":              queryData.sequenceNumber,
            "operator":                    queryData.operator,
            "queueHours":                  queryData.queueHours,
            "partRevision":                queryData.partRevision,
            "inspectionPartRevision":      queryData.inspectionPartRevision,
            "operationCode":               queryData.operationCode,
            "stepOrder":                   queryData.stepOrder,
            "subStepOrder":                queryData.subStepOrder,
            "engineering":                 queryData.engineering == true ? "T" : (queryData.engineering == false) ? "F" : undefined,
            "manufacturing":               queryData.manufacturing == true ? "T" : (queryData.manufacturing == false) ? "F" : undefined,
            "phantom":                     queryData.phantom == true ? "T" : (queryData.phantom == false) ? "F" : undefined,
            "inspection":                  queryData.inspection == true ? "T" : (queryData.inspection == false) ? "F" : undefined,
            "manuf":                       queryData.manuf == true ? "T" : (queryData.manuf == false) ? "F" : undefined,
            "osp":                         queryData.osp == true ? "T" : (queryData.osp == false) ? "F" : undefined,
            "nextOperationCode":           queryData.nextOperationCode,
            "nextOperationStepOrder":      queryData.nextOperationStepOrder,
            "nextOperationSubStepOrder":   queryData.nextOperationSubStepOrder,
            "dateOfOperationFrom":         queryData.dateOfOperationFrom ? dateToFrmtDate(queryData.dateOfOperationFrom) : queryData.dateOfOperationFrom,
            "dateOfOperationTo":           queryData.dateOfOperationTo ? dateToFrmtDate(queryData.dateOfOperationTo) : queryData.dateOfOperationTo,
            "ncNumber":                    queryData.ncNumber,
            "operatorResponsible":         queryData.operatorResponsible,
            "defectCode":                  queryData.defectCode,
            "referenceDesignator":         queryData.referenceDesignator,
            "defectQuantity":              queryData.defectQuantity,
            "component":                   queryData.component,
            "supplier":                    queryData.supplier,
            "siteCode":                    queryData.siteCode,
            "project":                     queryData.project,
            "routingTempUsed":             queryData.routingTempUsed,
            "routingTempRev":              queryData.routingTempRev,
            "planner":                     queryData.planner,
            "dateReleasedFrom":            queryData.dateReleasedFrom ? dateToFrmtDate(queryData.dateReleasedFrom) : queryData.dateReleasedFrom,
            "dateReleasedTo":              queryData.dateReleasedTo ? dateToFrmtDate(queryData.dateReleasedTo) : queryData.dateReleasedTo,
            "dateCompletionScheduledFrom": queryData.dateCompletionScheduledFrom ? dateToFrmtDate(queryData.dateCompletionScheduledFrom) : queryData.dateCompletionScheduledFrom,
            "dateCompletionScheduledTo":   queryData.dateCompletionScheduledTo ? dateToFrmtDate(queryData.dateCompletionScheduledTo) : queryData.dateCompletionScheduledTo,
            "workOrderStatus":             queryData.workOrderStatus,
            "priority":                    queryData.priority,
            "workShift":                   queryData.workShift,
            "groupNumber":                 queryData.groupNumber,
            "nextWorkCenter":              queryData.nextWorkCenter,
        };
        this.traceableElementTransactionsQueryService.getTraceElemTransactionsQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.gridSettings = {};
                this.domain.originalGridData = data.traceElementTransactionsList || [];
                this.domain.currentSelectedRecord.set({});
                this.domain.createNewDisable.set(false);
                this.queryComponent()?.navToTab(CODE_MAINTENANCE_TABS.LIST);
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
                this.domain.queryData.update(data => ({ ...data, partNumber: selectedRows[0].partNumber }));
                this.fldName = "";
            } else if ( this.fldName == "COMP") {
                this.domain.queryData.update(data => ({ ...data, component: selectedRows[0].partNumber }));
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
                this.domain.queryData.update(data => ({ ...data, workOrder: selectedListRow.workOrder }));
                this.fldName = "";
                this.workOrderUpdated();
            } else if ( this.fldName == "PWO") {
                this.domain.queryData.update(data => ({ ...data, prevWorkOrder: selectedListRow.workOrder }));
                this.fldName = "";
            }
        }
    }

    workOrderUpdated () {
        const queryData = this.domain.queryData();
        if (queryData.workOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    queryData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsQueryService.getWorkOrder(params).subscribe(data => {
                if (!data.message) {
                    this.domain.queryData.update(qData => ({ ...qData, partNumber: data.workOrder.partNumber }));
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
                this.domain.queryData.update(data => ({ ...data, operationCode: selectedListRows[0].operationCode }));
                this.fldName = "";
            } else if ( this.fldName == "NOC") {
                this.domain.queryData.update(data => ({ ...data, nextOperationCode: selectedListRows[0].operationCode }));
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
            this.domain.queryData.update(data => ({ ...data, locationCode: selectedRows[0].locateCode }));
        }
    }

    openWorkShiftForm() {
        this.workShiftFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workShiftFindFormGridClickOK(selectedRows: WorkShiftFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.update(data => ({ ...data, workShift: selectedRows[0].workShift }));
        }
    }

    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.update(data => ({
                ...data,
                project: selectedRows[0].project,
                contract: selectedRows[0].contract,
                priority: selectedRows[0].priorityRating
            }));
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.update(data => ({ ...data, workCenter: selectedListRow[0].workCenter }));
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.update(data => ({ ...data, factoryCode: selectedRows[0].factoryCode }));
        }
    }

    openRouteCodeFindFormModal() {
        this.routeCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(selectedListRow: RouteCodeFindFormEvent) {
        if (selectedListRow) {
            this.domain.queryData.update(data => ({
                ...data,
                routingTempUsed: selectedListRow[0].routeCode,
                routingTempRev: selectedListRow[0].routeRev
            }));
        }
    }

    openSupplierFindFormModal() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData) {
            this.domain.queryData.update(data => ({ ...data, supplier: supplierRowData[0].supplierNumber }));
        }
    }

    openPersonApprovalGroupModalScreen() {
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupClickOk(fldData: AssigneeRecordDataDTO[]) {
        if (fldData) {
            this.domain.queryData.update(data => ({ ...data, operator: fldData }));
        }
    }

    openDefectCodeFindFormModal() {
        this.defectCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, {moduleType: "SN"});
        });
    }

    defectCodeFindFormGridClickOK(selectedRows: DefectCodeFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.update(data => ({ ...data, defectCode: selectedRows[0].defectCode }));
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.queryData.update(data => ({ ...data, toolNumber: rows.selectedRows[0].toolNum }));
    }

    openNonconformanceFindFormModal() {
        this.nonconformanceFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
    }

    nonconformanceFindFormGridClickOK(selectedListRows: any[]) { // this findForm emits array of type any
        if (selectedListRows && selectedListRows[0].ncnumber) {
            this.domain.queryData.update(data => ({ ...data, ncNumber: selectedListRows[0].ncnumber }));
        }
    }

    validateSupplierAndGetSiteCodes() {
        const queryData = this.domain.queryData();
        if (queryData && queryData.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     queryData.supplier
            };
            this.traceableElementTransactionsQueryService.validateSupplier(params).subscribe(data => {
                const siteList = data.siteCodeList || [];
                this.domain.siteCodeList.set(siteList);
                this.domain.queryData.update(qData => {
                    const newData = { ...qData, siteCode: "" };
                    if (siteList && qData.siteCode && siteList.indexOf(qData.siteCode) < 0) {
                        newData.siteCode = "";
                    }
                    return newData;
                });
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
            this.domain.queryData.update(data => ({ ...data, nextWorkCenter: selectedListRow[0].workCenter }));
        }
    }
}
