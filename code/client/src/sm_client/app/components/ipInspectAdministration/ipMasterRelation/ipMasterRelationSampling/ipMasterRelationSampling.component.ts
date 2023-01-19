// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { IpMasterRelationSamplingService } from './ipMasterRelationSampling.service';
import { ExtendedIpSampLevel, IpMasterRelationDomain } from '../ipMasterRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';

import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';

import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import lodash from 'lodash';
import angular from 'angular';
import { IpMaster } from 'src/sm_client/app/common/dataservice/domain/ipMaster.model';
import { IpSampLevel } from 'src/sm_client/app/common/dataservice/domain/ipSampLevel.model';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { IpSampLevelHist } from 'src/sm_client/app/common/dataservice/domain/ipSampLevelHist.model';
import { GAutoLevel } from 'src/sm_client/app/common/dataservice/domain/gAutoLevel.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';


@Component({
    selector: 'ip-master-relation-sampling',
    templateUrl: './ipMasterRelationSampling.html'
})
export class IpMasterRelationSampling extends BaseComponentController implements OnInit, OnDestroy {
    ipMasterRelationSamplingService: IpMasterRelationSamplingService;
    dataService: DataService;
    domain: IpMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newIpMasterRelationRecord: IpSampLevel;
    record: IpMaster;
    vari: any[];
    readOnly: boolean;
    @ViewChild('ipSampLevel') dataGrid: GridComponent;
    @ViewChild('ipSampLevelHist') histDataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    dataLoading: boolean;
    ipMasterRelationSamplingListGridConfig: TipGridConfig<IpSampLevel>;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    ipMasterRelationSamplingList: ExtendedIpSampLevel[];
    orignalGridData: IpSampLevel[];
    gAutoLevelList: GAutoLevel[];
    newRecIndex: number;
    isGridDataModified: boolean;
    selectedRelationIndex: number;
    userAcceptedAllWarnings: boolean;
    ipMasterRelationSamplingHistListGridConfig: TipGridConfig<IpSampLevelHist>;
    samplingHistoryList: IpSampLevelHist[];
    ipMasterRelationSamplingListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ipMasterRelationSamplingListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    samplingHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    samplingHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ipMasterRelationSamplingListGridHelper: GridHelper;
    samplingHistoryListGridHelper: GridHelper;

    constructor(ipMasterRelationSamplingService: IpMasterRelationSamplingService,
            ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService) {
        super("ipMasterRelationSampling", tipSharedService.dataService, tipSharedService.uiRouter, ipMasterRelationDomain, tipSharedService);

        this.ipMasterRelationSamplingService = ipMasterRelationSamplingService;
        this.domain = ipMasterRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.domain.recordCreationInProcess = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
    
            this.domain.currentSelectedRecord = {};
            this.domain.currentSelectedRecord.isSamplingModified = false;
            this.domain.currentSelectedRecord.rStatus = "A";
            this.domain.currentSelectedRecord.operationCode = "";
            this.domain.currentSelectedRecord.partNumber = "";
            this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
            this.domain.currentSelectedRecord.ipMasterPk = 0;
            this.loadGridData();
            this.enabledDiabledHeaderFldsBasedOnIpSetup();
        });
    }

    enabledDiabledHeaderFldsBasedOnIpSetup() {
        this.domain.partNumberDisabled = false;
        this.domain.operationCodeDisabled = false;
    }

    ngOnInit(): void {
        super.onInit();
        this.ipMasterRelationSamplingListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_MASTER_SAMPLING_LIST_GRID_CONTAINER;
        this.ipMasterRelationSamplingListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME;
        this.samplingHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_MASTER_SAMPLING_LIST_HIST_GRID_CONTAINER;
        this.samplingHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_MASTER_SAMPLING_LIST_HIST_GRID_GENERIC_NAME;
        this.samplingHistoryList = [];
        this.ipMasterRelationSamplingList = [];
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.samplingHistoryListGridHelper = new GridHelper(this.dataService, this.samplingHistoryListGridContainer, 
            this.samplingHistoryListGenericName, this.histDataGrid.getGridInstance());
        this.ipMasterRelationSamplingListGridHelper = new GridHelper(this.dataService, this.ipMasterRelationSamplingListGridContainer, 
            this.ipMasterRelationSamplingListGenericName, this.dataGrid.getGridInstance());
        this.ipMasterRelationSamplingListGridConfig = this.ipSampleLevelGetGridConfig(this);
        this.ipMasterRelationSamplingHistListGridConfig = this.samplingHistoryListGetGridConfig(this);
        this.loadGridData();
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getAutoLevelList();
        this.getIpSampleLevelList();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.ipMasterRelationSamplingListGridConfig = this.ipSampleLevelGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        this.gridCanEdit = true;
        if (this.domain.isViewOnly()) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    getIpSampleLevelList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ipMasterPk) {
            let params = {
                "ipMasterPk":   this.domain.currentSelectedRecord.ipMasterPk,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.ipMasterRelationSamplingService.getIpSampleLevelListForIpMaster(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ipMasterRelationSamplingList = data.ipSampLevelList ? data.ipSampLevelList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = lodash.cloneDeep(this.ipMasterRelationSamplingList);
                }
            });
        } else {
            this.orignalGridData = [];
        }
    }

    getAutoLevelList() {
        this.ipMasterRelationSamplingService.getAutoLevelsList().subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gAutoLevelList =  data.gAutoLevelList;
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916R" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916N" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916T" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14R" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14N" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14T" });
            }
        });
    }

    ipSampleLevelGetGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipMasterRelationSamplingListGridContainer);
        gridConfig.columns = this.ipMasterRelationSamplingService.getListGridColumns( this.vari[0]);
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
        gridConfig.height = 500;
        //gridConfig.pageSize = 10;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = this.dataGrid.getGridInstance();
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, function ( index, col ) {
        //         if ( col.dataField === 'planCode' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'AUTO', "value": 'AUTO' },
        //                     { "key": 'Z14', "value": 'Z14' },
        //                     { "key": '1916', "value": '1916' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //         if ( col.dataField === 'useAsSamp' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'T', "value": 'T' },
        //                     { "key": 'F', "value": 'F' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //         if ( col.dataField === 'currLevel' ) {
        //             col.lookup = {
        //                 "dataSource": function (options) {
        //                     var dataSourceConfiguration = {
        //                         "store": self.gAutoLevelList
        //                     };
        //                     return dataSourceConfiguration;
        //                 },
        //                 "valueExpr":   'autoLevel',
        //                 "displayExpr": 'autoLevel'
        //             };
        //         }
        //         if ( col.dataField === 'discontinue' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'T', "value": 'T' },
        //                     { "key": 'F', "value": 'F' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //     } );
        // };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                let rowData = e.row.data;
                let filterValue  = null;
                if (rowData) {
                    if (rowData.planCode == "Z14") {
                        filterValue = [ "sampleType", "=", "Z14Custom" ];
                    } else if (rowData.planCode == "1916") {
                        filterValue = [ "sampleType", "=", "1916Custom" ];
                    } else {
                        filterValue = [ "sampleType", "=", rowData.planCode ];
                    }
                }
                if ( e.dataField == 'currLevel' ) {
                    let self_ = this;
                    e.editorOptions.dataSource = {
                        "store":  self_.gAutoLevelList,
                        "filter": filterValue
                    };
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.ipMasterRelationSamplingList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data) {
                e.component.columnOption("currLvlRev", "allowEditing", false);
                e.component.columnOption("changeDate", "allowEditing", false);
                e.component.columnOption("changeId", "allowEditing", false);
                e.component.columnOption("changeDirection", "allowEditing", false);
                if (e.data.ipMasterPk > 0) {
                    e.component.columnOption("planCode", "allowEditing", false);
                } else {
                    e.component.columnOption("planCode", "allowEditing", true);
                }
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.ipMasterRelationSamplingList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                //e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.ipMasterRelationSamplingList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.ipMasterRelationSamplingList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.oldData.currLevel ) {
                e.newData.prevLevel = e.oldData.currLevel ? e.oldData.currLevel : null;
            }
            e.newData.isEdited = 'T';
            this.isGridDataModified = true;
        };

        gridConfig.stateStoring = this.ipMasterRelationSamplingListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ipMasterRelationSamplingListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            e.row.data.changeId = self.userData.loginId;
            if (fieldName == "currLevel") {
                e.row.data.prevLevel = e.row.data.currLevel;
            }
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.domain.isViewOnly() ) {
            this.isGridDataModified = true;
            this.dataModified();
        }
    }

    dataModified () {
        if (!this.domain.isViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.currentSelectedRecord.isSamplingModified = true;
        }
    }

    cancelChange() {
        this.ipMasterRelationSamplingList = lodash.cloneDeep(this.orignalGridData);
        this.dataGrid.getGridInstance().refresh();
        this.isGridDataModified = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
    }

    addRow() {
        let row = {
            "ipMasterPk":      0,
            "planCode":        "",
            "currLevel":       "",
            "prevLevel":       "",
            "changeId":        this.userData.loginId,
            "changeDate":      null,
            "changeSource":    "",
            "changeReason":    "",
            "currLvlRev":      1,
            "useAsSamp":       "T",
            "rStatus":         "A",
            "businessUnit":    this.domain.currentSelectedRecord.businessUnit,
            "discontinue":     "T",
            "changeEvent":     null,
            "isEdited":        "F",
            "isNew":           "T",
            "changeDirection": "R"
        };
        this.ipMasterRelationSamplingList.push(row);
        this.selectedRelationIndex = this.ipMasterRelationSamplingList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.dataChangedInGrid();
    }

    deleteRow () {
        if (this.selectedRelationIndex !== undefined && this.selectedRelationIndex !== null) {
            this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
                if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.domain.currentSelectedRecord.ipMasterPk) {
                        this.ipMasterRelationSamplingList.splice(this.selectedRelationIndex, 1);
                    } else {
                        let deletedRow = lodash.cloneDeep(this.ipMasterRelationSamplingList[this.selectedRelationIndex]);
                        deletedRow.rStatus = 'I';
                        let params = {
                            "ipMaster":           this.domain.currentSelectedRecord,
                            "isCreatingIpMaster": false,
                            "ipSampLevelList":    [ deletedRow ],
                            "businessUnit":       this.domain.currentSelectedRecord.businessUnit
                        };
                        this.ipMasterRelationSamplingService.saveUpdateIpSampleLevelList(params).subscribe(data => {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.ipMasterRelationSamplingList.splice(this.selectedRelationIndex, 1);
                                this.selectedRelationIndex = this.selectedRelationIndex > 0 ? this.selectedRelationIndex - 1 : 0;
                                this.newRecIndex = 0;
                                this.orignalGridData = lodash.cloneDeep(this.ipMasterRelationSamplingList);
                            }
                        });
                    }
                }
            });
        }
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let element = this.getElementByBindValueForValidationOnly(errors[i].fieldName);
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", element) + '\n';
                } else if (errors[i].validationType == 'L') {
                    savedDataWarningMsgs.push( errors[i].fieldName );
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "partNumber") {
            return this.vari[0].PART_NUMBER;
        }
        if (bindValue == "operationCode") {
            return this.vari[0].OPERATION_CODE;
        }
        return {};
    }

    showNextWarningMessage(savedDataWarningMsgs) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.vari[0].YES_NO_VARIABLE;
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
        }
    }

    saveData() {
        let dataGrid = this.dataGrid.getGridInstance();
        let self = this;
        dataGrid.saveEditData().then( () => {
            self.saveToDatabase();
        });
    }

    validateSamplingData() {
        for (let i = 0;i < this.ipMasterRelationSamplingList.length;i++) {
            if (!this.ipMasterRelationSamplingList[i].planCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_PLAN_CODE;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                return false;
            } else if (!this.ipMasterRelationSamplingList[i].currLevel) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_CURRENT_LEVEL_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                return false;
            } else if (!this.ipMasterRelationSamplingList[i].changeReason) {
                this.warningMessage = this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    checkForDuplicateSampling() {
        for (let i = 0;i < this.ipMasterRelationSamplingList.length;i++) {
            for (let j = 0;j < this.orignalGridData.length && this.ipMasterRelationSamplingList[i].ipMasterPk == 0;j++) {
                if ( this.orignalGridData[j].planCode == this.ipMasterRelationSamplingList[i].planCode) {
                    this.warningMessage = this.vari[0].DUPLICATE_PLAN_CODE_EXIST;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                    return true;
                }
            }
        }
    }

    saveToDatabase () {
        let error = !this.validateSamplingData();
        if (!error) {
            error = this.checkForDuplicateSampling();
        }

        if (!error) {
            if (this.domain.currentSelectedRecord.ipMasterPk == 0 && this.domain.currentSelectedRecord.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
            }
            let editedSamplingLevelList = this.ipMasterRelationSamplingList.filter(item => (item.isEdited == "T" || item.ipMasterPk == 0) );
            let params = {
                "ipMaster":             this.domain.currentSelectedRecord,
                "isCreating":           ( this.domain.currentSelectedRecord.ipMasterPk != 0 && this.domain.currentSelectedRecord.ipMasterPk > 0 ) ? false : true,
                "ipSampLevelList":      editedSamplingLevelList,
                "businessUnit":         this.domain.currentSelectedRecord.businessUnit,
                "userAcceptedWarnings": this.userAcceptedAllWarnings
            };
            this.ipMasterRelationSamplingService.saveUpdateIpSampleLevelList(params).subscribe(data =>{
                if ( data.message) {
                    if (data.message == 'ACTIVE_IP_MASTER_EXIST' || data.message == 'DEACTIVE_IP_MASTER_EXIST') {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.handleValidationErrors(data.message);
                    }
                } else {
                    if (params.isCreating) {
                        this.domain.ipMasterRelGridData.push( data.ipMaster );
                        this.domain.currentIpMasterRelRecordIndex = this.domain.ipMasterRelGridData.length - 1;
                        this.domain.currentSelectedRecord = data.ipMaster;
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.recordCreationInProcess = false;
                        this.domain.dataChanged = false;
                        this.domain.deleteDisable =  false;
                        this.domain.createNewDisable =  false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationIndex = 0;
                        this.isGridDataModified = false;
                        this.newRecIndex = 0;
                    } else {
                        this.domain.dataChanged = false;
                        this.domain.deleteDisable =  false;
                        this.domain.createNewDisable =  false;
                        this.domain.saveDataDisable = true;
                        this.isGridDataModified = false;
                        this.loadGridData();
                    }
                    this.userAcceptedAllWarnings = false;
                }
            });
        }
    }

    getSamplingHistory() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ipMasterPk) {
            let params = {
                "ipMasterPk":   this.domain.currentSelectedRecord.ipMasterPk,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.ipMasterRelationSamplingService.getIpSampleLevelHistoryList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ipMasterRelationSamplingHistListGridConfig = this.samplingHistoryListGetGridConfig(this);
                    this.samplingHistoryList = data.ipSampleLevelHistList;
                    showModal('#samplingAuditModal');
                }
            });
        }
    }

    samplingHistoryListGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.samplingHistoryListGridContainer);  //Load default config from Grid Component
        gridConfig.columns = this.ipMasterRelationSamplingService.getListGridColumns( this.vari[0] );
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
       // gridConfig.pageSize = 10;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = this.samplingHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.samplingHistoryListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    // checkGoingToStateToSaveModifiedData () {
    //     let goingToState = this.tipSharedService.stateInfoService.get
    //     if (goingToState == "app.ipmasterrelation.ipmasterrelationsampling") {
    //         return false;
    //     }
    //     return true;
    // }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
        this.loadGridData();
    }
}
