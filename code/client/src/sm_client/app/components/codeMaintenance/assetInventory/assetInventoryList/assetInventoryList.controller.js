// LINT_TAG 7735B2C67431CB657AC41EC30947FC48894BDF1AD270460A8A14D1DCA5AEA353
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../assetInventory.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class AssetInventoryListController extends AssetInventoryController {
    constructor(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope, $location, $timeout, assetinventoryservice, messageDialogBoxService) {
        super(assetInventoryListService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.assetInventoryListService = assetInventoryListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetInventoryService = assetinventoryservice;
        this.domain = assetinventorydomain;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.domain.queryData.toolOptions === "E") {
            this.gridListContainer = this.enums.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-E";
            this.gridListGenericName = this.enums.ASSET_INVENTORY_LIST_GENERIC_NAME + "-E";
        }
        if (this.domain.queryData.toolOptions === "S") {
            this.gridListContainer = this.enums.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-S";
            this.gridListGenericName = this.enums.ASSET_INVENTORY_LIST_GENERIC_NAME + "-S";
        }
        if (this.domain.queryData.toolOptions === "N") {
            this.gridListContainer = this.enums.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-N";
            this.gridListGenericName = this.enums.ASSET_INVENTORY_LIST_GENERIC_NAME + "-N";
        }
        this.gridListConfig = this.getListGridConfigs(this);
        $scope.$emit('AssetStateChange', $state.current.name);
        let self = this;

        this.domain.assetListGridData = [];
        if (this.domain.originalGridData) {
            this.domain.assetListGridData = angular.copy(this.domain.originalGridData);
        }

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.assetListGridData,
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.removeCurrentRow();
        } );
        $scope.$on( 'DEFAULT_UPDATE', function ( ) {
            self.defaultAllUpdate();
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.addToolRow();
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.removeNewRow();
        } );
        $scope.$on( 'TOOL_ENTERED', function ( ) {
            self.validateEnteredTool();
        } );

        $scope.$on('tip:logout', ( ) => {
            $log.info("assetInventoryList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    defaultAllUpdate() {
        let self = this;
        angular.forEach(this.domain.assetListGridData, function(key) {
            key.updatedRecord = angular.copy(self.domain.defaultAll);
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    cancelChanges() {
        this.domain.newRecord = false;
        this.$state.go( this.stateName, {}, { "reload": this.stateName } );
    }

    removeNewRow() {
        this.domain.newRecord = false;
        this.domain.assetListGridData.pop();
        this.timeout(() => {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                this.updateGridRow();
            }
        }, 100);
    }

    toggleApply() {
        if (this.dateOfInventory != null) {
            this.applyToolList = [];
            this.addMissingTools();
        } else {
            let warningMessage = this.vari[0].ENTER_DATE_OF_INV_BEFORE_APPLYING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    addMissingTools() {
        let missingTools = [];
        var self = this;
        angular.forEach(this.domain.assetListGridData, function(key) {
            if (key.updatedRecord == "F") {
                missingTools.push(key);
            }
        });
        if (missingTools.length > 0) {
            let warningMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_WERE_SET_TO_FALSE;
            warningMessage = warningMessage.replace("%1%", missingTools.length);
            warningMessage = warningMessage + "\n" + this.vari[0].PRESS_YES_UPDATE_GT_MASTER_PROPERTY_RECORDS + "\n" + this.vari[0].PRESS_NO_UPDATE_GT_MASTER_PROPERTY_RECORDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(missingTools, function(rec) {
                            self.applyToolList.push(rec);
                        });
                    }
                    self.addAccountedTools();
                });
        } else {
            this.addAccountedTools();
        }
    }

    addAccountedTools() {
        let accountedTools = [];
        var self = this;
        angular.forEach(this.domain.assetListGridData, function(key) {
            if (key.updatedRecord == "T") {
                accountedTools.push(key);
            }
        });
        if (accountedTools.length > 0) {
            let warningMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_WERE_SET_TO_TRUE;
            warningMessage = warningMessage.replace("%1%", accountedTools.length);
            warningMessage = warningMessage + "\n" + this.vari[0].PRESS_YES_UPDATE_GT_MASTER_PROPERTY_RECORDS + "\n" + this.vari[0].PRESS_NO_UPDATE_GT_MASTER_PROPERTY_RECORDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(accountedTools, function(rec) {
                            self.applyToolList.push(rec);
                        });
                    }
                    self.applyChanges();
                });
        } else {
            this.applyChanges();
        }
    }

    applyChanges() {
        if (this.applyToolList.length > 0) {
            let invDate = this.frmtDateDetailedToDate(this.dateOfInventory, true);
            let invRefDocDate = this.dateToFrmtDate(this.dateofAuthorizing);
            this.applyToolList.forEach(rec => {
                rec.invDate = this.frmtDateDetailedToDate(rec.invDate, true);
                rec.invRefDocDate = this.dateToFrmtDate(rec.invRefDocDate);
            });
            let params = {
                "inventoryList": this.applyToolList,
                "invDate":       invDate,
                "invRefDoc":     this.assetDocumentNumber,
                "invRefDocDate": invRefDocDate,
                "businessUnit":  this.userData.businessUnit,
                "toolOptions":   this.domain.queryData.toolOptions,
            };
            this.dataService.saveUpdateAssetinventory( params )
                .then( data => {
                    $log.info( 'saveUpdateAssetinventory: ', data );
                    if ( data.data.message ) {
                        let warningMessage = data.data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let gtMasterList = data.data.gtMasterList;
                        for (var i = 0;i < this.domain.assetListGridData.length;i++) {
                            for (var x = 0;x < gtMasterList.length;x++) {
                                if (this.domain.assetListGridData[i].toolNum == gtMasterList[x].toolNum) {
                                    this.domain.assetListGridData[i].invDate = gtMasterList[x].invDate;
                                    this.domain.assetListGridData[i].invRefDoc = gtMasterList[x].invRefDoc;
                                    this.domain.assetListGridData[i].invRefDocDate = gtMasterList[x].invRefDocDate;
                                    this.domain.assetListGridData[i].invLastAccounted = gtMasterList[x].invLastAccounted;
                                }
                            }
                        }
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                } );
        }
    }

    removeCurrentRow() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "toolNums":     toolNums,
                        "isDeleting":   true
                    };

                    this.dataService.deleteReactiveGtMaster(params).then(() => {
                        this.domain.assetListGridData.splice(this.domain.currentRecordIndex, 1);
                    });
                }
            });
    }

    addToolRow(data) {
        let row = {};
        if (data) {
            row = {
                "updatedRecord":    "T",
                "toolNum":          data.toolNum,
                "toolNumRev":       data.toolNumRev,
                "toolNumStatus":    data.gtStatusCode,
                "VNumber":          data.VNumber,
                "location":         data.location,
                "invDate":          data.invDate,
                "invRefDoc":        data.invRefDoc,
                "invRefDocDate":    data.invRefDocDate,
                "invPostDate":      data.invPostDate,
                "testStationNum":   data.testStationNum,
                "toolNumDesc":      data.toolNumDesc,
                "locationCode":     data.locationCode,
                "businessUnit":     data.businessUnit,
                "stockRoom":        data.stockRoom,
                "gtype":            data.gtype,
                "invLastAccounted": data.invLastAccounted,
                // toolNumStatus: data.,
                // outEmployee: data.,
                // vNumberInv: data.,
                // siteCode: data.,
            };
        } else {
            row = {
                "updatedRecord": "T",
                "toolNum":       "",
            };
        }
        this.domain.assetListGridData.push(row);
        this.domain.currentGridResults.push(row);
        this.domain.currentSelectedRecord = row;
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.updateGridRow();
    }

    findCurrentRecordIndex () {
        this.timeout(() => {
            let dataGrid = getGridInstance( this.gridListContainer );
            this.domain.currentRecordIndex = dataGrid.getRowIndexByKey(this.currentSelectedRecord);
        }, 0);
    }

    validateEnteredTool() {
        let params = {
            "toolNum":      ( this.domain.toolNum ).toUpperCase(),
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.listGTMaster( params ).then( data =>{
            if ( data.data.message ) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.gtMasterResponseList && data.data.gtMasterResponseList.length == 1) {
                    this.checkDuplicateTool(data.data.gtMasterResponseList[0]);
                } else {
                    let warningMessage = this.vari[0].INVALID_ASSET_NUMBER;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        } );
    }

    checkDuplicateTool(data) {
        let self = this;
        let ok = true;
        angular.forEach(this.domain.assetListGridData, function(key) {
            if ( key.toolNum == data.toolNum ) {
                ok = false;
                if (!self.domain.newRecord) {
                    key.updatedRecord == "T" ?  key.updatedRecord = "F" : key.updatedRecord = "T";
                }
            }
        });
        if (ok) {
            if (this.domain.newRecord) {
                this.updateNewRecord(data);
            } else {
                this.addToolRow(data);
            }
            this.domain.newRecord = false;
            this.domain.toolNum = "";
        } else if (self.domain.newRecord) {
            let warningMessage = this.vari[0].DUPLICATE_ASSET_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.toolNum = "";
        }
    }

    updateNewRecord(data) {
        this.domain.currentSelectedRecord.toolNum = data.toolNum;
        this.domain.currentSelectedRecord.toolNumRev = data.toolNumRev;
        this.domain.currentSelectedRecord.toolNumStatus = data.gtStatusCode;
        this.domain.currentSelectedRecord.VNumber = data.VNumber;
        this.domain.currentSelectedRecord.location = data.location;
        this.domain.currentSelectedRecord.invDate = data.invDate;
        this.domain.currentSelectedRecord.invRefDoc = data.invRefDoc;
        this.domain.currentSelectedRecord.invRefDocDate = data.invRefDocDate;
        this.domain.currentSelectedRecord.invPostDate = data.invPostDate;
        this.domain.currentSelectedRecord.testStationNum = data.testStationNum;
        this.domain.currentSelectedRecord.toolNumDesc = data.toolNumDesc;
        this.domain.currentSelectedRecord.locationCode = data.locationCode;
        this.domain.currentSelectedRecord.businessUnit = data.businessUnit;
        this.domain.currentSelectedRecord.stockRoom = data.stockRoom;
        this.domain.currentSelectedRecord.gtype = data.gtype;
        this.domain.currentSelectedRecord.invLastAccounted = data.invLastAccounted;
        this.updateGridRow();
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (this.domain.queryData.toolOptions === "E") {
            gridConfig.columns = this.getListGridColumnsEmployee( this.vari[0] );
        }
        if (this.domain.queryData.toolOptions === "S") {
            gridConfig.columns = this.getListGridColumnsSupplier( this.vari[0] );
        }
        if (this.domain.queryData.toolOptions === "N") {
            gridConfig.columns = this.getListGridColumnsNot( this.vari[0] );
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnly
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.assetListGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', e.component);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                } else {
                    e.component.selectRowsByIndexes(self.domain.currentRecordIndex);
                }
                self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                    });
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && !this.domain.newRecord) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.domain.newRecord) {
                    self.updateGridRow();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if ( this.domain.newRecord ) {
                e.component.selectRowsByIndexes( this.domain.currentRecordIndex );
                if (e.data.toolNum != self.domain.currentSelectedRecord.toolNum) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if ( !this.domain.newRecord ) {
                e.component.selectRowsByIndexes( e.rowIndex );
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns(columns);
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'updatedRecord' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onCellClick = ( e ) => {
            e.component.selectRowsByIndexes( e.rowIndex );
        };
        return gridConfig;
    }

    getListGridColumnsEmployee(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.ASSET_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
                "alignment":    'center',
                "dataField":    'locationCode',
                "caption":      lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang.REQUESTING_EMPLOYEE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsSupplier(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD,
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.ASSET_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang.SUPPLIER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang.REQUESTING_EMPLOYEE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsNot(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang.UPDATED_RECORD,
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang.ASSET_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang.TOOL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang.DATE_OF_INVENTORY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang.AUTHORIZING_DOCUMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang.TEST_STATION_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang.STOCK_ROOM_LOCATION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    if (this.domain.newRecord) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.domain.newRecord = false;
                                    this.$state.go(this.goingToStateWithoutSaving, {});
                                }
                            });
                    }
                }
                super.cleanup();
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AssetInventoryListController;
