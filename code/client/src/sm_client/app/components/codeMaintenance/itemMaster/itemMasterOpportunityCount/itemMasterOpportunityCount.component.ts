import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import $log from "hlog";
import {ItemMasterOpportunityCountService} from "./itemMasterOpportunityCount.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import lodash, {isEqual} from 'lodash';
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridColumn, TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {ProcessFindFormComponent} from "../../../common/findFormAngular/processFindForm/processFindForm.component";
import {OperationFindFormComponent} from "../../../common/findFormAngular/operationFindForm/operationFindForm.component";
import {LoginIdFindFormComponent} from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import {MessageDialogBoxAngularService} from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import {GetPnToOpeationRelListRequestDTO} from "../../../../common/dataservice/dto/getPnToOpeationRelListRequestDTO.model";
import {GPnToOperation} from "../../../../common/dataservice/domain/gPnToOperation.model";
import {CreateOrUpdateOpportunityCountRequestDTO} from "../../../../common/dataservice/dto/createOrUpdateOpportunityCountRequestDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";

@Component({
    selector: 'item-master-opportunity-count',
    templateUrl: './itemMasterOpportunityCount.html'
})
export class ItemMasterOpportunityCount extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    itemMasterOpportunityCountService: ItemMasterOpportunityCountService;

    opportunityCountListGridContainer: string;
    opportunityCountListGenericName: string;
    gridHelper: GridHelper;
    opportunityCountListGridConfig: TipGridConfig<GPnToOperation>;
    itemMasterRecord: GetItemMasterQueryResponseObject;
    opportunityCountList: GPnToOperation[];
    orignalGridData: GPnToOperation[];
    selectedRelation: GPnToOperation;
    newRecIndex: number;
    selectedRelationIndex: number;
    gridDataKey: any;

    isScreenReadOnly: boolean;
    disableDeleteButton: boolean;
    isDataModified: boolean;
    dataLoading: boolean;
    gridCanEdit: boolean;
    focusId: string;

    locationCodeParams = {
        appliesTo: [],
        unsetAll: true
    };

    processCodeFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processCodeFindFormInit(e: ProcessFindFormComponent) {
        this.processCodeFindForm.componentSetter(e);
    }
    operationCodeFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationCodeFindFormInit(e: OperationFindFormComponent) {
        this.operationCodeFindForm.componentSetter(e);
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(itemMasterOpportunityCountService: ItemMasterOpportunityCountService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super("itemMasterOpportunityCount", itemMasterDomain, tipSharedService);
        this.itemMasterOpportunityCountService = itemMasterOpportunityCountService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.opportunityCountListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GRID_CONTAINER;
        this.opportunityCountListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPPORTUNITY_COUNT_LIST_GENERIC_NAME;
        this.opportunityCountList = [];
        this.newRecIndex = 0;
        this.isDataModified = false;
        this.disableDeleteButton = true;
        this.gridCanEdit = true;

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.selectedRelationIndex = 0;
            this.newRecIndex = 0;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.selectedRelationIndex = 0;
            this.newRecIndex = 0;
            this.loadDataOnScreen();
        });
        this.loadDataOnScreen();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.gridHelper = new GridHelper(this.dataService, this.opportunityCountListGridContainer, this.opportunityCountListGenericName, this.dataGrid.getGridInstance());
        this.opportunityCountListGridConfig = this.listGetGridConfig();
    }

    loadDataOnScreen () {
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep( this.domain.modifiedItemMasterRecord ) : lodash.cloneDeep( this.domain.currentSelectedRecord );
        if (this.itemMasterRecord) {
            this.loadOpportunityCountData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            this.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.opportunityCountListGridConfig = this.listGetGridConfig();
        }
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.gridCanEdit = true;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if ( this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
            this.gridCanEdit = false;
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.gridCanEdit = false;
        }
    }

    loadOpportunityCountData() {
        let params : GetPnToOpeationRelListRequestDTO = {
            "businessUnit": this.itemMasterRecord.businessUnit,
            "partNumber":   this.itemMasterRecord.partNumber
        };
        this.itemMasterOpportunityCountService.getOpportunityCountDataForItemMaster(params).subscribe( data =>{
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.opportunityCountList = data.pnToOperationList ? data.pnToOperationList : [];
                this.orignalGridData = lodash.cloneDeep(this.opportunityCountList);
            }
        });
    }

    listGetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.opportunityCountListGridContainer); 
        gridConfig.columns = this.itemMasterOpportunityCountService.getOpportunityCountListGridColumns( this.vari[0] );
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
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.opportunityCountList[this.selectedRelationIndex];
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes([this.newRecIndex]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, function ( index, col ) {
        //         if (col.dataField === 'processCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.processCode) {
        //                     container.append(`${options.data.processCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProcessCodeFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.processCode,
        //                         "maxLength": 20,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             options.key.isModified = true;
        //                             this.dataChanged();
        //                         }
        //                     });
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridProcessCodeFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if (col.dataField === 'operationCode') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.operationCode) {
        //                     container.append(`${options.data.operationCode} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridOperationCodeFindForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.operationCode,
        //                         "maxLength": 15,
        //                         "inputAttr": {
        //                             'style': "text-transform: uppercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toUpperCase() : '');
        //                             options.key.isModified = true;
        //                             this.dataChanged();
        //                         }
        //                     });
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridOperationCodeFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if (col.dataField === 'emailTo') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.emailTo) {
        //                     container.append(`${options.data.emailTo} `);
        //                 } else {
        //                     container.append(`${""} `);
        //                 }
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdForm(${options.rowIndex})"></i>`)(this.scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":          options.data.emailTo,
        //                         "maxLength":      8,
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value);
        //                             options.key.isModified = true;
        //                             this.dataChanged();
        //                         }
        //                     });
        //                 if (this.itemMasterRecord.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openLoginIdForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(this.$compile(template)(this.scope));
        //                 }
        //             };
        //         }
        //         if ( col.dataField === 'applyToDpm' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'T', "value": 'T' },
        //                     { "key": 'F', "value": 'F' },
        //                     { "key": '', "value": '' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //         if ( col.dataField === 'processDefault' ) {
        //             col.lookup = {
        //                 "dataSource": [
        //                     { "key": 'T', "value": 'T' },
        //                     { "key": 'F', "value": 'F' },
        //                     { "key": '', "value": '' } ],
        //                 "valueExpr":   'key',
        //                 "displayExpr": 'value'
        //             };
        //         }
        //     } );
        // };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.dataField == 'opportunityCount' ) {
                this.columnValueChanged(e, "opportunityCount");
            }
            if ( e.dataField == 'applyToDpm' ) {
                this.columnValueChanged(e, "applyToDpm");
            }
            if ( e.dataField == 'processDefault' ) {
                this.columnValueChanged(e, "processDefault");
            }
            if ( e.dataField == 'groupSize' ) {
                this.columnValueChanged(e, "groupSize");
            }
            if ( e.dataField == 'calcFrequency' ) {
                this.columnValueChanged(e, "calcFrequency");
            }
            if ( e.dataField == 'cpv' ) {
                this.columnValueChanged(e, "cpv");
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.opportunityCountList.indexOf(e.data);
            if ((this.isDataModified == true && index != this.selectedRelationIndex) || this.itemMasterRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            if (e.data && (e.data.businessUnit != this.userData.businessUnit || !e.data.isNew) ) {
                this.disableDeleteButton = true;
                e.component.columnOption("processCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("processCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
            }
            if ( this.isDataModified == false) {
                this.newRecIndex = this.opportunityCountList.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRecIndex]);
            } else {
                //e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (this.isDataModified == false) {
                let data = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    this.selectedRelationIndex = this.opportunityCountList.indexOf(data);
                } else {
                    this.selectedRelationIndex = this.opportunityCountList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.processCode ) {
                e.newData.processCode = e.newData.processCode ? e.newData.processCode.toUpperCase() : null;
            }
            if ( e.newData.operationCode ) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoving', e );
            let defer = $.Deferred();
            this.deleteRow( e.data, defer, e);
            //e.cancel = defer.promise();
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isModified = true;
            this.dataChanged();
        };
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
        }
    }

    cancelChange() {
        this.opportunityCountList = lodash.cloneDeep(this.orignalGridData);
        this.dataGrid.getGridInstance().refresh();
        this.isDataModified = false;
    }

    addRow() {
        let row : GPnToOperation = {
            "gpnToOperationPk": 0,
            "processCode":      "",
            "operationCode":    "",
            "partNumber":       this.itemMasterRecord.partNumber,
            "opportunityCount": null,
            "businessUnit":     this.itemMasterRecord.businessUnit,
            "loginid":          this.userData.loginId,
            "groupSize":        null,
            "emailTo":          "",
            "cpv":              null,
            "calcFrequency":    null,
            "processDefault":   "F",
            "applyToDpm":       "F",
            "isNew":            true
        };
        this.opportunityCountList.push(row);
        this.selectedRelationIndex = this.opportunityCountList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.dataChanged();
    }

    deleteData () : void {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            rowKeys.forEach(( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = dataGrid.getRowIndexByKey( row );
                dataGrid.deleteRow( rIndex );
            } );
        }
    }

    saveData () : void {
        let error = false;
        for (let i = 0;i < this.opportunityCountList.length;i++) {
            if (!this.opportunityCountList[i].operationCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                this.showWarningMessage(this.warningMessage);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.opportunityCountList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && this.opportunityCountList[i].isNew && !error;j++) {
                    if ( this.orignalGridData[j].operationCode == this.opportunityCountList[i].operationCode && this.orignalGridData[j].processCode == this.opportunityCountList[i].processCode) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD_EXIST;
                        this.showWarningMessage(this.warningMessage);
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params : CreateOrUpdateOpportunityCountRequestDTO = {
                "gPnToOperationList": this.opportunityCountList,
                "businessUnit":       this.itemMasterRecord.businessUnit,
                "partNumber":         this.itemMasterRecord.partNumber
            };
            this.itemMasterOpportunityCountService.saveOrUpdateOpportunityCount( params ).subscribe( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD_EXIST;
                    } else if ( data.message == "INVALID_PROCESS_CODE" ) {
                        this.focusId = 'processCode';
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_PROCESS_CODE;
                    } else if ( data.message == "INVALID_OPERATION" ) {
                        this.focusId = 'operationCode';
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    } else if ( data.message == "INVALID_LOGINID" ) {
                        this.focusId = 'emailTo';
                        this.warningMessage = this.vari[0].INVALID_LOGINID;
                    } else {
                        this.warningMessage = data.message;
                    }
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.loadOpportunityCountData();
                    this.dataGrid.getGridInstance().refresh();
                    this.isDataModified = false;
                }
            } );
        }
    }

    focusCell( dataField ) : void {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if ( selectedRow && dataField ) {
            let rIndex = dataGrid.getRowIndexByKey( selectedRow );
            dataGrid.focus(dataGrid.getCellElement(rIndex, dataField));
            this.focusId = "";
        }
    }

    deleteRow ( row, defer, e) : void {
        if ( row ) {
            let params : CreateOrUpdateOpportunityCountRequestDTO = {
                "partNumber":    this.itemMasterRecord.partNumber,
                "operationCode": row.operationCode,
                "processCode":   row.processCode,
                "businessUnit":  row.businessUnit,
            };
            this.itemMasterOpportunityCountService.deleteOpportunityCount( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.showWarningMessage(this.warningMessage);
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( this.dataGrid.getGridInstance().getRowIndexByKey(row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    //Find Form Start
    openGridProcessCodeFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            setTimeout(() => {
                this.processCodeFindForm.loadComponent().then(component => {
                    component.showFindForm();
                });
            }, 0);
        }
    }

    processCodeFindFormGridClickOK(data) {
        if (data && data[0].processCode) {
            this.gridDataKey.processCode = data[0].processCode;
            this.dataChanged();
        }
    }

    openGridOperationCodeFindForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            let params =
            setTimeout(() => {
                this.operationCodeFindForm.loadComponent().then(component => {
                    component.showFindForm();
                });
            }, 0);
        }
    }

    selectOperationFind(data) {
        if (data && data[0] && data[0].operationCode) {
            this.gridDataKey.operationCode = data[0].operationCode;
            this.dataChanged();
        }
    }

    openLoginIdForm(index) {
        let datagrid = this.dataGrid.getGridInstance();
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        setTimeout(() => {
            this.loginIdFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    loginIdFindFormGridClickOK(data) {
        if (data && data[0].loginId) {
            this.gridDataKey.emailTo = data[0].loginId;
            this.gridDataKey.isModified = true;
            this.dataChanged();
        }
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord ) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
