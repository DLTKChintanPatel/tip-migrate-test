'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, effect, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GtMasterService } from "../gtMaster.service";
import { GtMasterDomain } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtMasterPreventiveMaintenanceService } from "./gtMasterPreventiveMaintenance.service";
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GtIntervalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIntervalRequestDTO.model';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GtIntervalResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIntervalResponseDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { MaintenanceDetailsComponent } from '../../../gageAndTool/common/maintenanceDetails-angular/maintenanceDetails.component';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

interface ExtendedGtPreventMaintenance extends GtPreventMaintenance {
    isNew?: boolean;
}

@Component({
    selector: 'gt-master-preventive-maintenance',
    templateUrl: './gtMasterPreventiveMaintenance.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        SupplierFindFormComponent,
        ProcedureCodeFindFormComponent,
        MaintenanceDetailsComponent,
        DxTextBoxModule
    ]
})
export class GtMasterPreventiveMaintenanceComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    tabViewOnly: boolean;
    preventiveMaintenanceDataEdited: boolean;
    preventiveMaintenanceGridContainer: string;
    preventiveMaintenanceGridGenericName: string;
    gridPreventiveMaintenanceConfig: TipGridConfig<ExtendedGtPreventMaintenance>;
    gridCanEdit: boolean;
    preventiveMaintenanceListGridData: ExtendedGtPreventMaintenance[];
    currentRecordIndex: number;
    currentSelectedRecord: ExtendedGtPreventMaintenance;
    currentSelectedRecordCopy: ExtendedGtPreventMaintenance;
    intervalTypeList: GtIntervalResponseDTO[];
    preventiveMaintenanceNewRecord: boolean;
    gridDataCopyBeforeInserting: ExtendedGtPreventMaintenance[];
    goingToStateWithoutSaving: string;
    preventiveMaintenanceListGridHelp: GridHelper;

    preventiveMaintenanceGridCompopnent = viewChild.required<GridComponent>(GridComponent);

    supplierFindFormRef = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();

    procedureCodeFindFormRef = viewChild<ProcedureCodeFindFormComponent>(ProcedureCodeFindFormComponent);
    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();

    maintenanceDetailsRef = viewChild<MaintenanceDetailsComponent>(MaintenanceDetailsComponent);
    maintenanceDetails = new LazyLoadedChildHelper<MaintenanceDetailsComponent>();

    constructor(private gtMasterPreventiveMaintenanceService: GtMasterPreventiveMaintenanceService,
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public notificationService: NotificationService,
        public tipSharedService: TipSharedService,
        public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterPreventiveMaintenance", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.supplierFindFormRef();
            if (component) {
                this.supplierFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.procedureCodeFindFormRef();
            if (component) {
                this.procedureCodeFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.maintenanceDetailsRef();
            if (component) {
                this.maintenanceDetails.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsPreventiveMaintenance232");
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER;
        this.preventiveMaintenanceGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVENTIVE_MAINTENANCE_GRID_GENERIC_NAME;
        this.gridCanEdit = !this.tabViewOnly;
        this.getIntervalTypes();
        this.preventiveMaintenanceListGridData = [];
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.getMasterPreventiveMaintenance();
        }
        
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.getMasterPreventiveMaintenance();
        });
        
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
            this.getMasterPreventiveMaintenance();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.getMasterPreventiveMaintenance();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.preventiveMaintenanceListGridHelp = new GridHelper(this.tipSharedService.angularDataService, this.preventiveMaintenanceGridContainer, 
            this.preventiveMaintenanceGridGenericName, this.preventiveMaintenanceGridCompopnent().getGridInstance());
        this.gridPreventiveMaintenanceConfig = this.getPreventiveMaintenanceGridConfigs();
    }
    
    getgtMasterPreventiveMaintenance(req: GtPreventMaintenanceRequestDTO) {
        return firstValueFrom(this.gtMasterPreventiveMaintenanceService.getgtMasterPreventiveMaintenance(req)).then(result=>result);
    }

    updateGridRow() {
        let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
        dataGrid.selectRows([this.currentSelectedRecord], false);
    }

    getMasterPreventiveMaintenance() {
        let params: GtPreventMaintenanceRequestDTO = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.userData.businessUnit
        };
        let tempCurrentRecordIndex = this.currentRecordIndex ? this.currentRecordIndex : 0;
        this.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList;
                    this.currentRecordIndex = null;
                    this.currentSelectedRecord = {};
                    this.currentSelectedRecordCopy = {};
                    this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                    this.preventiveMaintenanceDataEdited = false;
                    if (!this.domain.viewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.currentSelectedRecord().toolNum).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.domain.viewOnly.set(true);
                                    this.tabViewOnly = true;
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.messageDialogBoxService.show(this.generateRecordLockInfoMessage(data), MESSAGE_DIALOG_BOX.OK);
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                    }
                                }
                            }
                        });
                    }

                    if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                        if (this.notificationService) {
                            this.manageSubscription("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                        }
                    }
                    this.preventiveMaintenanceGridCompopnent().getGridInstance().refresh();
                    setTimeout(() => {
                        if (data.gtPreventMaintenanceList && data.gtPreventMaintenanceList.length) {
                            let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
                            dataGrid.selectRowsByIndexes([ tempCurrentRecordIndex ]);
                        }
                    }, 150);
                }
            });
    }

    getPreventiveMaintenanceGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.preventiveMaintenanceGridContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.gtMasterPreventiveMaintenanceService.getListGridColumns(this.lang(), this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            if (this.preventiveMaintenanceListGridData && this.preventiveMaintenanceListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentRecordIndex = 0;
                    this.currentSelectedRecord = e.component.getKeyByRowIndex(0);
                    this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                } else {
                    dataGrid.selectRows([this.currentSelectedRecord], false);
                    e.component.selectRowsByIndexes([this.preventiveMaintenanceListGridData.indexOf(this.currentSelectedRecord)]);
                    this.currentRecordIndex = e.component.getRowIndexByKey(this.currentSelectedRecord);
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.preventiveMaintenanceDataEdited == true && e.data != this.currentSelectedRecord) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data;
                if (!this.preventiveMaintenanceDataEdited) {
                    this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                }
                let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
                dataGrid.selectRows([this.currentSelectedRecord], false);
                // this.oldRecord.gtMasterPk = e.data.gtMasterPk;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentRecordIndex = e.component.getRowIndexByKey(e.selectedRowsData[0]);
            this.currentSelectedRecord = e.selectedRowKeys[0];
            if (!this.preventiveMaintenanceDataEdited) {
                this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.preventiveMaintenanceDataEdited) {
                    this.currentSelectedRecord = e.data;
                    this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                    this.currentRecordIndex = e.component.getRowIndexByKey(e.key);
                }
                let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
                dataGrid.selectRows([this.currentSelectedRecord], false);
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || !this.gridCanEdit || this.domain.isGtMasterRecReadOnly()) {
                if (e.rowType == 'data' && e.column.dataField == 'pmType') {
                    e.component.columnOption("pmType", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'VNumber') {
                    e.component.columnOption("VNumber", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'commRefNum') {
                    e.component.columnOption("commRefNum", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'maintainedIntOrExt') {
                    e.component.columnOption("maintainedIntOrExt", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'certificateNum') {
                    e.component.columnOption("certificateNum", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'lastPmDate') {
                    e.component.columnOption("lastPmDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmDueDate') {
                    e.component.columnOption("pmDueDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalType') {
                    e.component.columnOption("intervalType", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalsQtyToDate') {
                    e.component.columnOption("intervalsQtyToDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmLastIntervalCompleted') {
                    e.component.columnOption("pmLastIntervalCompleted", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalFrequency') {
                    e.component.columnOption("pmIntervalFrequency", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalsDue') {
                    e.component.columnOption("pmIntervalsDue", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmFrequency') {
                    e.component.columnOption("pmFrequency", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmCalUses') {
                    e.component.columnOption("pmCalUses", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmTotalNumUses') {
                    e.component.columnOption("pmTotalNumUses", "allowEditing", false);
                }
            } else {
                if (e.rowType == 'data' && e.column.dataField == 'pmType') {
                    e.component.columnOption("pmType", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'VNumber') {
                    e.component.columnOption("VNumber", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'commRefNum') {
                    e.component.columnOption("commRefNum", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'maintainedIntOrExt') {
                    e.component.columnOption("maintainedIntOrExt", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'certificateNum') {
                    e.component.columnOption("certificateNum", "allowEditing", true);
                }
                if (e.rowType == 'data' && e.column.dataField == 'lastPmDate') {
                    e.component.columnOption("lastPmDate", "allowEditing", true);
                    e.component.columnOption("lastPmDate", "dataType", "date");
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmDueDate') {
                    e.component.columnOption("pmDueDate", "dataType", "date");
                    e.component.columnOption("pmDueDate", "allowEditing", this.domain.gtType.lockCalDueMaint == 'F');
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalType') {
                    e.component.columnOption("intervalType", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'intervalsQtyToDate') {
                    e.component.columnOption("intervalsQtyToDate", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmLastIntervalCompleted') {
                    e.component.columnOption("pmLastIntervalCompleted", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalFrequency') {
                    e.component.columnOption("pmIntervalFrequency", "allowEditing", e.data.pmType == 'Interval' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmIntervalsDue') {
                    e.component.columnOption("pmIntervalsDue", "allowEditing", false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmFrequency') {
                    e.component.columnOption("pmFrequency", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmCalUses') {
                    e.component.columnOption("pmCalUses", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
                if (e.rowType == 'data' && e.column.dataField == 'pmTotalNumUses') {
                    e.component.columnOption("pmTotalNumUses", "allowEditing", e.data.pmType == 'Uses' ? true : false);
                }
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == "pmType") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.pmType = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "maintainedIntOrExt") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.maintainedIntOrExt = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "certificateNum") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.certificateNum = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "lastPmDate") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.lastPmDate = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "pmDueDate") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.pmDueDate = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "pmFrequency") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.pmFrequency = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "intervalType") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.intervalType = args.value;
                    this.dataModified();
                };
            } else if (e.dataField == "intervalsQtyToDate") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.intervalsQtyToDate = args.value;
                  //  e.row.data.pmIntervalsDue = args.value + e.row.data.pmIntervalFrequency;
                    this.dataModified();
                };
            } else if (e.dataField == "pmLastIntervalCompleted") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.pmLastIntervalCompleted = args.value;
                   // e.row.data.pmIntervalsDue = args.value + e.row.data.pmIntervalFrequency;
                    this.dataModified();
                };
            } else if (e.dataField == "pmIntervalFrequency") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.pmIntervalFrequency = args.value;
                    e.row.data.pmIntervalsDue = e.row.data.pmIntervalsDue ? e.row.data.pmIntervalsDue: 
                        e.row.data.pmIntervalFrequency + (e.row.data.pmLastIntervalCompleted? e.row.data.pmLastIntervalCompleted : 0);
                  //  e.row.data.pmIntervalsDue = args.value + e.row.data.intervalsQtyToDate;
                    this.dataModified();
                };
            } else if (e.dataField == "pmIntervalsDue") {
                e.editorOptions.onValueChanged = (args) => {
                     e.row.data.pmIntervalsDue = e.row.data.pmIntervalFrequency + e.row.data.pmLastIntervalCompleted;
                     this.dataModified();
                };
            }
        };

        gridConfig.stateStoring = this.preventiveMaintenanceListGridHelp.initGridStateStoring();
        gridConfig.toolbar = this.preventiveMaintenanceListGridHelp.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getIntervalTypes() {
        let params: GtIntervalRequestDTO = {
            "rstatus":       "A",
            "businessUnit": this.userData.businessUnit
        };
        this.gtMasterPreventiveMaintenanceService.listIntervalType( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listIntervalType: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.intervalTypeList = data.gtIntervalList;
                    this.intervalTypeList.sort((a, b) => (a.intervalType > b.intervalType) ? 1 : -1);
                }
            } );
    }

    maintenanceDetailCallback(event) {
        this.getMasterPreventiveMaintenance();
    }

    addPreventiveMaintenance() {
        this.preventiveMaintenanceNewRecord = true;
        this.dataModified();
        let params = {
            "isNew":        true,
            "businessUnit": this.userData.businessUnit,
            "pmStatus":     "N",
            "pmType":       null
        };

        if (this.preventiveMaintenanceListGridData.length > 0) {
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.preventiveMaintenanceListGridData);
        } else {
            this.gridDataCopyBeforeInserting = [];
            let param = lodash.cloneDeep(params);
            param.pmType = "";
            this.gridDataCopyBeforeInserting.push(param);
        }

        this.preventiveMaintenanceListGridData.push(params);
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = params;
        this.currentSelectedRecordCopy = lodash.cloneDeep(params);
        this.updateGridRow();
        setTimeout(() => {
            let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
            this.currentRecordIndex = dataGrid.getRowIndexByKey(params);
        }, 0);
    }

    rowCancelChanges() {
        let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
        this.currentRecordIndex = dataGrid.getRowIndexByKey(this.currentSelectedRecord);
        let index = this.preventiveMaintenanceListGridData.indexOf(this.currentSelectedRecord);
        if (this.preventiveMaintenanceNewRecord == true) {
            this.preventiveMaintenanceListGridData.splice(index, 1);
            if (this.preventiveMaintenanceListGridData.length > 0) {
                if (this.currentRecordIndex > 0) {
                    this.currentRecordIndex--;
                }
                this.currentSelectedRecord = dataGrid.getKeyByRowIndex(this.currentRecordIndex);
                this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                dataGrid.selectRows([this.currentSelectedRecord], false);
            }
        } else {
            this.currentSelectedRecord = lodash.cloneDeep(this.currentSelectedRecordCopy);
            this.preventiveMaintenanceListGridData[index] = this.currentSelectedRecord;
        }
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceNewRecord = false;
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
        }
    }

    deleteTestStationData() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.deletePreventiveMaintenance();
            }
        });
    }

    deletePreventiveMaintenance() {
        let params: GtPreventMaintenanceRequestDTO = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "pmType":       this.currentSelectedRecord.pmType,
            "gtPmSn":       this.currentSelectedRecord.gtPmSn,
            "isDeleted":    true,
        };
        this.gtMasterPreventiveMaintenanceService.updateGtEscalationVoidDocument(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList ? data.gtPreventMaintenanceList : [];
                this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                this.preventiveMaintenanceDataEdited = false;
                this.preventiveMaintenanceNewRecord = false;
                this.currentSelectedRecord = this.preventiveMaintenanceListGridData[0] ? this.preventiveMaintenanceListGridData[0] : {};
                this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
                dataGrid.refresh();
            }
        });
    }

    savePreventiveMaintenance() {
        let params: any = {
            "toolNum":      this.domain.currentSelectedRecord().toolNum,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "isNew":        this.currentSelectedRecord.isNew ? this.currentSelectedRecord.isNew : false
        };
        if (!this.preventiveMaintenanceNewRecord && this.preventiveMaintenanceListGridData.length > 0) {
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.preventiveMaintenanceListGridData);
        }
        let data = this.currentSelectedRecord;
        let exists = false;
        if (data.pmType) {
            if (this.gridDataCopyBeforeInserting) {
                this.gridDataCopyBeforeInserting.forEach(gridData => {
                    exists = exists || this.isDuplicatePM(gridData, data);
                });
            }
            if (!exists) {
                params.pmType =  data.pmType;
                params.commRefNum =  data.commRefNum;
                params.maintainedIntOrExt =  data.maintainedIntOrExt;
                params.lastPmDate =  data.lastPmDate ? dateToFrmtDate(data.lastPmDate) : data.lastPmDate;
                params.pmDueDate =  data.pmDueDate ? dateToFrmtDate(data.pmDueDate) : data.pmDueDate;
                params.certificateNum =  data.certificateNum;
                params.escPmDate =  data.escPmDate;
                params.escPmLoginid =  data.escPmLoginid;
                params.pmStatus =  data.pmStatus;
                params.pmComplete =  data.pmComplete ? data.pmComplete : "F";
                params.completeDate =  data.completeDate;
                params.ncsn =  data.ncsn;
                params.gtsn =  data.gtsn;
                params.nextPmDate =  data.nextPmDate;
                params.VNumber =  data.VNumber;
                params.pmFrequency =  data.pmFrequency;
                params.pmTotalNumUses =  data.pmTotalNumUses;
                params.pmCalUses =  data.pmCalUses;
                params.intervalType =  data.intervalType;
                params.pmIntervalFrequency =  data.pmIntervalFrequency;
                params.intervalsQtyToDate =  data.intervalsQtyToDate;
                params.gtPmSn = data.isNew ? 0 : data.gtPmSn;
                params.pmMaintUpdated =  data.pmMaintUpdated ? data.pmMaintUpdated : "F";
                params.pmIntervalsDue =  data.pmIntervalsDue;
                params.pmLastIntervalCompleted = data.pmLastIntervalCompleted;
                params.whoModified = this.userData.loginId;
                params.dateModified = this.getCurrentDate();
                params.businessUnit = data.businessUnit;
                params.isNew = data.isNew ? data.isNew : false;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_PREVENTIVE_MAINTENANCE_TYPE_EXISTS"), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            exists = true;
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_PREVENTIVE_MAINTENANCE_TYPE"), MESSAGE_DIALOG_BOX.OK);
        }
        if (!exists) {
            this.gtMasterPreventiveMaintenanceService.updateGtEscalationVoidDocument(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList ? data.gtPreventMaintenanceList : [];
                    this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
                    this.preventiveMaintenanceDataEdited = false;
                    this.preventiveMaintenanceNewRecord = false;
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[0] ? this.preventiveMaintenanceListGridData[0] : {};
                    this.currentSelectedRecordCopy = lodash.cloneDeep(this.currentSelectedRecord);
                    if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                        super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
                    }
                    let dataGrid = this.preventiveMaintenanceGridCompopnent().getGridInstance();
                    dataGrid.refresh();
                }
            });
        }
    }

    isDuplicatePM(gridData, data) {
        return gridData.pmType
            && gridData.pmType == data.pmType
            && gridData.intervalType == data.intervalType
            && gridData.commRefNum == data.commRefNum
            && gridData.maintainedIntOrExt == data.maintainedIntOrExt
            && gridData.gtPreventMaintenancePk != data.gtPreventMaintenancePk;
    }

    openSupplierFindForm () {
        if (this.gridCanEdit) {
            this.supplierFindForm.loadComponent().then(component => {
                component.showFindForm()
            });
        }
    }

    supplierFindFormGridClickOK(selectedRows: SupplierFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.currentSelectedRecord.VNumber = selectedRows[0].supplierNumber;
            this.dataModified();
        }
    }

    showMaintenanceDetails() {
        this.maintenanceDetails.loadComponent().then(component => {
            component.showMaintenanceDetails(this.currentSelectedRecord, true)
        });

    }

    openProcedureCodeFindForm() {
        if (this.gridCanEdit) {
            this.procedureCodeFindForm.loadComponent().then(component => {
                component.showFindForm()
            });
        }
    }

    procedureCodeFindFormGridClickOK(selectedRows: ProcedureCodeFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.currentSelectedRecord.commRefNum = selectedRows[0].commRefNum;
            this.dataModified();
        }
    }

    getCurrentDate() {
        let currentDate = dateToFrmtDate(new Date);
        return currentDate;
    }

    dataModified () {
        if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
            this.preventiveMaintenanceDataEdited = true;
            this.lockGtMasterRecord(this.domain.currentSelectedRecord().toolNum);
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        if (this.domain.currentSelectedRecord()) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if (this.preventiveMaintenanceDataEdited && this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            doLogout = false;
                            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                    }
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                    this.domain.wasRecordLockedbyOther = this.domain.lockedByOther;
                    this.checkNotGoingToLockedState(transitionInfo);
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    // TODO: Fix hlog usage - $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.currentSelectedRecord() && this.domain.currentSelectedRecord().toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.currentSelectedRecord().toolNum);
                        this.notificationService.unsubscribe("GT" + this.domain.currentSelectedRecord().toolNum + this.userData.businessUnit, this);
                    }
                    break;
            }
        }
        return doLogout;
    }

    onValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        options.setValue(e.value ? e.value.toUpperCase() : null);
        this.dataModified();
    }
}// Missing CommonModule export
