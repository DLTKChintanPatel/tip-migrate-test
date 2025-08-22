import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiMasterRelationDomain } from '../riMasterRelation.domain';
import { RiMasterRelationSamplingService } from './riMasterRelationSampling.service';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RiSampLevel } from 'src/sm_client/app/common/dataservice/domain/riSampLevel.model';
import { GAutoLevel } from 'src/sm_client/app/common/dataservice/domain/gAutoLevel.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { RiSampLevelHist } from 'src/sm_client/app/common/dataservice/domain/riSampLevelHist.model';
import { RiSampleLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSampleLevelSaveUpdateRequestDTO.model';
import { RiMasterRelationCommonController } from '../riMasterRelationCommon.controller';
import { isNullOrEmpty, objectIsEmpty } from './src/sm_client/app/utils/objectUtils';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';
import { RiMasterRelationService } from '../riMasterRelation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ri-master-relation-sampling',
    templateUrl: './riMasterRelationSampling.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiMasterRelationSampling extends RiMasterRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    riMasterRelationSamplingService: RiMasterRelationSamplingService;
    angularDataService: AngularDataService;
    domain: RiMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild('samplingDataGrid') dataGrid: GridComponent;
    @ViewChild('samplingDataGridHist') dataGridHist: GridComponent;
    riMasterRelationSamplingGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riMasterRelationSamplingGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riMasterRelationSamplingHistoryGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riMasterRelationSamplingHistoryGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riMasterRelationSamplingGridHelper: GridHelper;
    riMasterRelationSamplingHistoryGridHelper: GridHelper;
    readOnly: boolean;
    gAutoLevelList: GAutoLevel[];
    riMasterRelationSamplingListGridConfig: TipGridConfig<RiSampLevel>;
    samplingHistoryListGridConfig: TipGridConfig<RiSampLevelHist>;
    samplingHistoryList: RiSampLevelHist[];
    selectedRelation: RiSampLevel;
    selectedRelationIndex: number;
    gridDataSource: TipGridDataSource<RiSampLevel>;
    disabledDeleteRelationBtn: boolean;
    selectedRelationCopy: RiSampLevel;
    relationNewRecord: boolean;
    currentRiMasterRelationRelationGridData: RiSampLevel[];
    riMasterRelationRelationGridData: RiSampLevel[];
    record: RiMasterQueryResultRecordDTO;

    constructor(riMasterRelationSamplingService: RiMasterRelationSamplingService, riMasterRelationDomain: RiMasterRelationDomain, 
        tipSharedService: TipSharedService, riMasterRelationService: RiMasterRelationService) {
        super("riMasterRelationSampling", riMasterRelationDomain, tipSharedService, riMasterRelationService);
        this.riMasterRelationSamplingService = riMasterRelationSamplingService;
        this.domain = riMasterRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.riMasterRelationSamplingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_SAMPLING_LIST_GRID_CONTAINER;
        this.riMasterRelationSamplingGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME;
        this.riMasterRelationSamplingHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER;
        this.riMasterRelationSamplingHistoryGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME;
        this.domain.riMasterRelationSamplingList = [];
        this.riMasterRelationRelationGridData = [];
        this.currentRiMasterRelationRelationGridData = [];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.riMasterRelationSamplingGridHelper = new GridHelper(this.angularDataService, this.riMasterRelationSamplingGridContainer, 
            this.riMasterRelationSamplingGridGenericName, this.dataGrid.getGridInstance());
        this.riMasterRelationSamplingHistoryGridHelper = new GridHelper(this.angularDataService, this.riMasterRelationSamplingHistoryGridContainer, 
            this.riMasterRelationSamplingHistoryGridGenericName, this.dataGridHist.getGridInstance());
        this.setGridDataSource();
        this.loadGridConfigAndData();
    }

    setGridDataSource() {
        this.gridDataSource  = new TipGridDataSource(
            this.getOriginalGridData.bind(this),
            this.getCurrentGridResults.bind(this),
            this.getCurrentSelectedRecord.bind(this),
            this.getCurrentRecordIndex.bind(this),
            this.setCurrentGridResults.bind(this),
            this.setCurrentSelectedRecord.bind(this),
            this.setCurrentRecordIndex.bind(this)
        );
    }

    getOriginalGridData(): RiSampLevel[] {
        return this.riMasterRelationRelationGridData;
    }
    getCurrentGridResults(): RiSampLevel[] {
        return this.currentRiMasterRelationRelationGridData;
    }
    getCurrentSelectedRecord(): RiSampLevel {
        return this.selectedRelation;
    }
    getCurrentRecordIndex(): number {
        return this.selectedRelationIndex;
    }
    setCurrentGridResults(gridData: RiSampLevel[]) {
        this.currentRiMasterRelationRelationGridData = gridData;
    }
    setCurrentSelectedRecord(record: RiSampLevel) {
        this.selectedRelation = record;
    }
    setCurrentRecordIndex(index: number) {
        this.selectedRelationIndex = index;
    }

    loadGridConfigAndData () {
        this.riMasterRelationSamplingListGridConfig = this.getListGridConfigs();
        this.samplingHistoryListGridConfig = this.samplingHistoryListGetGridConfig();
        this.loadGridData();
    }

    loadGridData() {
        this.getAutoLevelList().then(success => {
            if (success) {
                this.getRiSampleLevelList().then(success => {
                    if (success) {
                        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                    }
                });
            }
        });
    }

    getRiSampleLevelList(): Promise<boolean> {
        if (this.domain.record?.riMasterPk) {
            let params = {
                "riMasterPk":   this.domain.record.riMasterPk,
                "businessUnit": this.domain.record.businessUnit
            };
            return firstValueFrom(this.riMasterRelationSamplingService.getRiSampleLevelListForRiMaster(params)).then(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.loadData(lodash.get(data, 'riSmapleLevelList', []));
                    return true;
                }
            });
        } else {
            this.domain.riMasterRelationSamplingList = [];
            return Promise.resolve(false);
        }
    }

    loadData(relationDataList: RiSampLevel[]) {
        this.domain.riMasterRelationSamplingList = relationDataList;
        this.currentRiMasterRelationRelationGridData = lodash.cloneDeep(this.domain.riMasterRelationSamplingList);
        this.riMasterRelationRelationGridData = lodash.cloneDeep(this.domain.riMasterRelationSamplingList);
        if (this.selectedRelation == null) {
            this.selectedRelation = this.currentRiMasterRelationRelationGridData[0];
        }
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
    }

    getAutoLevelList(): Promise<boolean> {
        return firstValueFrom(this.riMasterRelationSamplingService.getAutoLevelsList()).then(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.gAutoLevelList =  data.gAutoLevelList;
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916R" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916N" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916T" });
                // this.autoLevelList = gAutoLevelList.filter(item => item.sampleType == "AUTO");
                // this.z14LevelList = gAutoLevelList.filter(item => item.sampleType == "Z14");
                return true;
            }
        });
    }

    isGridEditable(): boolean {
        return !this.readOnly;
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMasterRelationSamplingGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationSamplingService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.currentRiMasterRelationRelationGridData || this.currentRiMasterRelationRelationGridData.length == 0) {
                this.selectedRelation = null;
                this.selectedRelationIndex = -1;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                this.setRelationRecord(this.currentRiMasterRelationRelationGridData[0]);
                e.component.selectRows([this.selectedRelation], false);
            } else if (lastSelectedRow && !lodash.isEqual(lastSelectedRow, this.selectedRelation)) {
                this.setRelationRecord(lastSelectedRow);
                e.component.selectRows([this.selectedRelation], false);
            }
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRelationRecord.bind(this)
            });
        };
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, (( index, col ) => {
                if ( col.dataField === 'planCode' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'AUTO', "value": 'AUTO' },
                            { "key": 'Z14', "value": 'Z14' },
                            { "key": '1916', "value": '1916' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'useAsSamp' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'currLevel' ) {
                    col.lookup = {
                        "dataSource": (options => {
                            let dataSourceConfiguration = {
                                "store": this.gAutoLevelList,
                            };
                            return dataSourceConfiguration;
                        }),
                        "valueExpr":   'autoLevel',
                        "displayExpr": 'autoLevel'
                    };
                }
                if ( col.dataField === 'discontinue' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            }));
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                let rowData = e.row.data;
                let filterValue  = null;
                if (rowData) {
                    if (rowData.planCode == "Z14") {
                        filterValue = [ "sampleType", "=", "Z1.4" ];
                    } else if (rowData.planCode == "1916") {
                        filterValue = [ "sampleType", "=", "1916Custom" ];
                    } else {
                        filterValue = [ "sampleType", "=", rowData.planCode ];
                    }
                }
                if ( e.dataField == 'currLevel' ) {
                    e.editorOptions.dataSource = {
                        "store":  this.gAutoLevelList,
                        "filter": filterValue
                    };
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.domain.relationDataEdited && !lodash.isEqual(e.data, this.selectedRelation)) {
                e.cancel = true;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.relationDataEdited) {
                    this.setRelationRecord(e.data);
                }
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.readOnly || this.domain.isRecordEdited()) {
                this.disabledDeleteRelationBtn = true;
                e.component.columnOption("planCode", "allowEditing", false);
                e.component.columnOption("useAsSamp", "allowEditing", false);
                e.component.columnOption("currLevel", "allowEditing", false);
                e.component.columnOption("changeReason", "allowEditing", false);
                e.component.columnOption("discontinue", "allowEditing", false);
            } else {
                this.disabledDeleteRelationBtn = false;
                e.component.columnOption("useAsSamp", "allowEditing", true);
                e.component.columnOption("currLevel", "allowEditing", true);
                e.component.columnOption("changeReason", "allowEditing", true);
                e.component.columnOption("discontinue", "allowEditing", true);
                if (e.data && e.data.riMasterPk <= 0) {
                    e.component.columnOption("planCode", "allowEditing", true);
                } else {
                    e.component.columnOption("planCode", "allowEditing", false);
                }
            }
            if (!this.domain.relationDataEdited) {
                this.setRelationRecord(e.data);
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
                e.component.selectRows([this.selectedRelation], false);
            } else {
                return;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (this.domain.relationDataEdited == false) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    this.selectedRelationIndex = this.currentRiMasterRelationRelationGridData.indexOf(data);
                } else {
                    this.selectedRelationIndex = this.currentRiMasterRelationRelationGridData.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.oldData.currLevel ) {
                e.newData.prevLevel = e.oldData.currLevel ? e.oldData.currLevel : null;
            }
            e.newData.isEdited = 'T';
            this.domain.relationDataEdited = true;
        };
        gridConfig.stateStoring = this.riMasterRelationSamplingGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riMasterRelationSamplingGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addRelation() {
        this.domain.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: RiSampLevel = {
            "riMasterPk":   0,
            "planCode":     "",
            "currLevel":    "",
            "prevLevel":    "",
            "changeId":     this.userData.loginId,
            "changeDate":   null,
            "changeSource": "",
            "changeReason": "",
            "currLvlRev":   1,
            "useAsSamp":    "T",
            "rStatus":      "A",
            "businessUnit": this.domain.record.businessUnit,
            "discontinue":  "T",
            "changeEvent":  null,
            "isEdited":     "F",
            // "isNew":        "T"
        };
        this.currentRiMasterRelationRelationGridData.push(params);
        this.riMasterRelationRelationGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.currentRiMasterRelationRelationGridData.length - 1;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
    }

    deleteRelationConfirm() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let recordCopy = lodash.cloneDeep(this.domain.record);
        let relationCopy = lodash.cloneDeep(this.selectedRelation);
        this.convertDataForServer(recordCopy);
        this.convertDataForServer(relationCopy);
        let params: RiSampleLevelSaveUpdateRequestDTO = {
            riMaster:           recordCopy,
            isCreatingRiMaster: false,
            riSampleLevelList:  [ relationCopy ],
            businessUnit:       this.domain.record.businessUnit
        };
        params.riSampleLevelList[0].rStatus = "I";
        this.riMasterRelationSamplingService.saveUpdateRiSampleLevelList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                let origIndex = this.domain.riMasterRelationSamplingList.findIndex(rel => rel.planCode == this.selectedRelation.planCode &&
                    rel.riMasterPk == this.selectedRelation.riMasterPk && rel.businessUnit == this.selectedRelation.businessUnit);
                this.domain.riMasterRelationSamplingList.splice(origIndex, 1);
                this.riMasterRelationRelationGridData = lodash.cloneDeep(this.domain.riMasterRelationSamplingList);
                this.currentRiMasterRelationRelationGridData = lodash.cloneDeep(this.domain.riMasterRelationSamplingList);
                this.setRecordAndRefresh();
            }
        });
    }

    setRecordAndRefresh() {
        if (this.currentRiMasterRelationRelationGridData && this.currentRiMasterRelationRelationGridData.length > 0) {
            if (this.selectedRelationIndex < this.currentRiMasterRelationRelationGridData.length) {
                this.setRelationRecord(this.currentRiMasterRelationRelationGridData[this.selectedRelationIndex]);
            } else if (this.selectedRelationIndex > 0) {
                this.setRelationRecord(this.currentRiMasterRelationRelationGridData[--this.selectedRelationIndex]);
            } else {
                this.setRelationRecord(this.currentRiMasterRelationRelationGridData[0]);
            }
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        } else {
            this.selectedRelation = {};
        }
        this.dataGrid.getGridInstance().refresh();
    }

    saveRelation() {
        this.saveRiMasterRelation([this.selectedRelation]);
    }

    validateRelationData(recordsToSave: RiSampLevel[]) {
        let error = false;
        for (let i=0; i<recordsToSave.length; i++) {
            let currentRecord = recordsToSave[i];
            if (isNullOrEmpty(currentRecord.planCode)) {
                let warningMessage = this.getVariMessage(this.vari[0].PLEASE_ENTER_PLAN_CODE);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            } else if (isNullOrEmpty(currentRecord.currLevel)) {
                let warningMessage = this.getVariMessage(this.vari[0].PLEASE_ENTER_CURRENT_LEVEL_BEFORE_CONTINUING);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            }
            for(let j=0; j < this.domain.riMasterRelationSamplingList.length && this.relationNewRecord && !error; j++) {
                if (this.domain.riMasterRelationSamplingList[j].planCode == currentRecord.planCode) {
                    let warningMessage = this.getVariMessage(this.vari[0].DUPLICATE_PLAN_CODE_EXIST);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    error = true;
                }
            }
        }
        return error;
    }

    saveRiMasterRelation(recordsToSave: RiSampLevel[]) {
        if (!this.validateRelationData(recordsToSave)) {
            let recordCopy = lodash.cloneDeep(this.domain.record);
            this.convertDataForServer(recordsToSave);
            this.convertDataForServer(recordCopy);
            let params: RiSampleLevelSaveUpdateRequestDTO = {
                "riMaster":           recordCopy,
                "isCreatingRiMaster": this.domain.isNewRecord(),
                "riSampleLevelList":  recordsToSave,
                "businessUnit":       this.domain.record.businessUnit
            };            
            this.riMasterRelationSamplingService.saveUpdateRiSampleLevelList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadData(this.riMasterRelationRelationGridData);
                    this.domain.relationDataEdited = false;
                    this.relationNewRecord = false;
                }
            });
        }
    }

    rowCancelChanges() {
        this.selectedRelation = null;
        this.loadData(this.domain.riMasterRelationSamplingList);
        this.domain.relationDataEdited = false;
        this.relationNewRecord = false;
        this.dataGrid.getGridInstance().refresh();
        
    }

    disabledCreateRelation() {
        return !this.domain.record || this.domain.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly
            || (this.userData.businessUnit != this.domain.record.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.record || this.domain.relationDataEdited  || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly || this.disabledDeleteRelationBtn
            || !this.currentRiMasterRelationRelationGridData || this.currentRiMasterRelationRelationGridData.length == 0 || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.domain.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly;
    }

    setRelationRecord(record: RiSampLevel) {
        if (record) {
            this.selectedRelation = record;
            this.selectedRelationIndex = this.currentRiMasterRelationRelationGridData ? this.currentRiMasterRelationRelationGridData.findIndex(rel => rel.planCode == this.selectedRelation.planCode &&
                rel.riMasterPk == this.selectedRelation.riMasterPk && rel.businessUnit == this.selectedRelation.businessUnit) : -1;
        }
    }

    refreshRiMasterRelationGrid() {
        if (this.domain.riMasterRelationSamplingList?.length <= 0) {
            this.loadGridData();
        } else {
            this.riMasterRelationRelationGridData = lodash.cloneDeep(this.domain.riMasterRelationSamplingList);
            this.currentRiMasterRelationRelationGridData = lodash.cloneDeep(this.riMasterRelationRelationGridData);
            if (this.currentRiMasterRelationRelationGridData && this.currentRiMasterRelationRelationGridData.length > 0 && this.dataGrid) {
                this.setRelationRecord(this.currentRiMasterRelationRelationGridData[0]);
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        }
        this.domain.relationDataEdited = false;
    }

    getSamplingHistory() {
        if (this.domain.record?.riMasterPk) {
            let params: RiFirstRcptSkipLotSampleListRequestDTO = {
                "riMasterPk":   this.domain.record.riMasterPk,
                "businessUnit": this.domain.record.businessUnit
            };
            this.riMasterRelationSamplingService.getRiSampleLevelHistoryList(params).subscribe(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.samplingHistoryList = data.riSampleLevelHistList;
                    showModal("#samplingAuditModal");
                }
            });
        }
    }

    samplingHistoryListGetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMasterRelationSamplingHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationSamplingService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = this.riMasterRelationSamplingHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riMasterRelationSamplingHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    recordChanged(record: RiMasterQueryResultRecordDTO) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.loadGridData();
        super.recordChanged(record);
        this.readOnly = this.domain.isViewOnly() || this.domain.readOnly || (objectIsEmpty(record) && !this.domain.isNewRecord()) ||
            (!objectIsEmpty(record) && (record.businessUnit != this.userData.businessUnit));
    }
}
