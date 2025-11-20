import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceElementStatusFormViewService } from './traceElementStatusFormView.service';
import { TraceElementStatusDomain } from '../traceElementStatus.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { SnTransCurrAudit } from 'src/sm_client/app/common/dataservice/domain/snTransCurrAudit.model';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'trace-element-status-form-view',
    templateUrl: './traceElementStatusFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        WorkCenterFindFormComponent,
        GridComponent,
        TipAttributeDirectivesModule
    ]
})
export class TraceElementStatusFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceElementStatusFormViewService: TraceElementStatusFormViewService;
    angularDataService: AngularDataService;
    domain: TraceElementStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    readOnly: boolean;
    historyListGridContainer: string;
    historyListGenericName: string;
    historyList: SnTransCurrAudit[];
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    fldType: string;
    operationFindFormParams: any;
    gridHelper: GridHelper;
    traceElementStatusHistoryListGridConfig: TipGridConfig<SnTransCurrAudit>;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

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
    constructor(traceElementStatusFormViewService: TraceElementStatusFormViewService,
            traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService, router: Router) {
        super("traceElementStatusFormView", tipSharedService.angularDataService, tipSharedService.navigationService, traceElementStatusDomain, tipSharedService, router);

        this.traceElementStatusFormViewService = traceElementStatusFormViewService;
        this.domain = traceElementStatusDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain.originalSelectedRecord = {};

        this.historyListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info("traceElementStatusFormView tip:logout");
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
            self.vari = self.angularDataService.returnLanguage();
        } );

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', ()=> {
            self.loadDates();
        });

        this.loadDates();

        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.historyListGridContainer, this.historyListGenericName, this.dataGrid.getGridInstance());
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        this.domain.clearFlags();
    }

    loadDates() {
        if (this.domain.currentSelectedRecord) { 
            this.domain.currentSelectedRecord.opdatetime = this.domain.currentSelectedRecord ? frmtDateToDate(this.domain.currentSelectedRecord.opdatetime) : null;
            this.domain.currentSelectedRecord.dateModifiedString = this.domain.currentSelectedRecord ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.dateModified) : "";
            this.domain.currentSelectedRecord.dateUidConfirmedString = this.domain.currentSelectedRecord ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.dateUidConfirmed) : "";
        }
    }

    openPartNumberFindFormModal() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.partNumber = selectedRows[0].partNumber;
            this.domain.recordIsEdited();
        }
    }

    openWorkOrderFindFormModal() {
        this.workOrderFindFormComponent.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent');
        });
    }

    selectWorkOrderFind(currentSelectedRecord: WorkOrderFindFormEvent) {
        if (currentSelectedRecord) {
            this.domain.currentSelectedRecord.workOrder = currentSelectedRecord.workOrder;
            this.domain.recordIsEdited();
        }
    }

    openOperationFindFormModal(fld: string) {
        this.fldType = fld;
        this.operationFindFormParams = {"appliesTo": []}
        this.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(currentSelectedRecords: OperationFindFormEvent) {
        if (currentSelectedRecords && currentSelectedRecords.length > 0 ) {
            if (this.fldType == "LO") {
                this.domain.currentSelectedRecord.lastOperation = currentSelectedRecords[0].operationCode;
            } else if (this.fldType == "NO") {
                this.domain.currentSelectedRecord.nextOperation = currentSelectedRecords[0].operationCode;
            }
            this.domain.recordIsEdited();
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.factoryCode = selectedRows[0].factoryCode;
            this.domain.recordIsEdited();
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
            this.domain.currentSelectedRecord.locateCode = selectedRows[0].locateCode;
            this.domain.recordIsEdited();
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(currentSelectedRecord: WorkCenterFindFormEvent) {
        if (currentSelectedRecord) {
            this.domain.currentSelectedRecord.workCenter = currentSelectedRecord[0].workCenter;
            this.domain.recordIsEdited();
        }
    }

    openAuditTrail() {
        if (this.domain.currentSelectedRecord) {
            let params: GetTraceStatusInternCustSnRelHistRequestDTO = {
                "snsn":         this.domain.currentSelectedRecord.snsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.traceElementStatusFormViewService.getTraceElementStatusHistory(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal("#traceElementStatusAuditModal");
                    this.traceElementStatusHistoryListGridConfig = this.getHistoryListGridConfig();
                    this.historyList = data.snTransCurrAuditList;
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyListGridContainer);
        gridConfig.columns = this.traceElementStatusFormViewService.getHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.paging = {
			pageSize: 10
		};
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.domain.originalSelectedRecord = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    isTraceElementStatusViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    openNextWorkCenterFindFormModal() {
        this.nextWorkCenterFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }
    nextWorkCenterFindFormGridClickOK(currentSelectedRecord: WorkCenterFindFormEvent) {
        if (currentSelectedRecord) {
            this.domain.currentSelectedRecord.nextWorkCenter = currentSelectedRecord[0].workCenter;
            this.domain.recordIsEdited();
        }
    }
}

