// LINT_TAG 7F30B66B35904843DC07CAFEF222EDA123E14BD0327E0468CDED326130DD33A9
'use strict';
import $log from 'hlog';
import ExportLicenseController from '../exportLicense.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetRowIndexByKey, gridDeleteRow, gridSaveEditData  } from '../../../grid/grid.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

class ExportLicensePartNumberRelController extends ExportLicenseController {
    constructor(exportLicensePartNumberRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, $compile, messageDialogBoxService) {
        super('exportLicensePartNumberRel', dataService, exportlicensedomain, exportLicensePartNumberRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicensePartNumberRelService = exportLicensePartNumberRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.$compile = $compile;

        this.partNumberRelationListGridContainer = this.enums.PN_EXPORT_REL_LIST_GRID_CONTAINER;
        this.partNumberRelationListGenericName = this.enums.PN_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.partNumberRelationList = [];
        this.partNumberRelationListGridConfig = null;
        this.lowerPartNumberRelationListGridContainer = this.enums.LOWER_PN_EXPORT_REL_LIST_GRID_CONTAINER;
        this.lowerPartNumberRelationListGenericName = this.enums.LOWER_PN_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.lowerPartNumberRelationList = [];
        this.lowerPartNumberRelationListGridConfig = null;
        this.initData();

        this.selectBOMPartRevContainer = "selectBOMPartRevContainer";
        this.bomPartRevGridConfig = null;
        this.snBOMUpperList = [];

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initData();
            getGridInstance(self.partNumberRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on( 'RELOAD_DATA', function ( event, arg ) {
            self.initData();
            getGridInstance(self.partNumberRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.initData();
            getGridInstance(self.partNumberRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicensePartNumberRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.loadGridData();
    }

    initData() {
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.disableDeleteButton = false;
        this.gridDataKey = {};
        this.isGridDataModified = false;
        this.selectMultiple = false;
        this.isFromLower = false;
        this.mutliplePnCurrentRec = {};
        this.pnElRelWarningClickOk = null;
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getUpperPartExportRelData();
        this.getLowerPartExportRelData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.partNumberRelationListGridConfig = this.partNumberExportRelGetGridConfig( this );
            this.lowerPartNumberRelationListGridConfig = this.lowerPartNumberExportRelGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        // this.domain.accessType != "E"
        if (!this.domain.currentSelectedRecord || this.domain.accessType != "E"  || this.domain.currentSelectedRecord.rstatus != "A" ||
        this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
        !(this.userData.menuAccessMap.ACtsPartNumber746 && this.userData.menuAccessMap.ACtsPartNumber746.accessType == "E")) {
            this.isScreenReadOnlyGrid = true;
        }
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
    }

    getUpperPartExportRelData() {
        this.partNumberRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getUpperPartRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = angular.copy(this.partNumberRelationList);
    }

    partNumberExportRelGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicensePartNumberRelService.getUpperPartExportRelListColumn( this.vari[0]);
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
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // var dataGrid = getGridInstance( self.partNumberRelationListGridContainer );
            // var keys = dataGrid.getSelectedRowKeys();
            // if ( keys.length == 0) {
            //     self.selectedRelationIndex = 0;
            //     e.component.selectRowsByIndexes( 0 );
            // } else {
            //     e.component.selectRowsByIndexes(this.newRecIndex);
            // }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridUpperPartFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.partNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.isUpdated = "T";
                                    let params = {
                                        "partNumber":   options.data.partNumber,
                                        "businessUnit": options.data.businessUnit
                                    };
                                    self.getUpperLevelPartRevListInfo(params, false);
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridUpperPartFieldModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'partNumber' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     self.columnValueChanged(e, "partNumber");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data && (e.data.acExportLicenseDetailPk > 0 || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
            if (e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit) {
                e.component.columnOption("partNumber", "allowEditing", true);
            } else {
                e.component.columnOption("partNumber", "allowEditing", false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            e.data.acExportLicenseDetailPk = 0,
            e.data.detailElsn = 0,
            e.data.elsn = this.domain.currentSelectedRecord.elsn,
            e.data.revision = 0,
            e.data.recordType = "U",
            e.data.partNumber = null,
            e.data.partType = null,
            e.data.loginid = "",
            e.data.permission = "T",
            e.data.countryCode = "",
            e.data.dateModified = null,
            e.data.whoModified = this.userData.loginId,
            e.data.isUpdated = "T";
            e.component.columnOption("partNumber", "allowEditing", true);
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.partNumber || e.data.partNumber === "" && e.data.partNumber !== "") {
                e.data.partNumber = angular.uppercase(e.data.partNumber);
            }
            if (e.data.partNumber) {
                if (!this.checkIfSameRecordExist(this.partNumberRelationList, e.data.partNumber)) {
                    this.updateDomainRelationRecords();
                    e.cancel = false;
                } else {
                    this.pnElRelWarningClickOk = null;
                    this.warningMessage = this.vari[0].PART_NUMBER_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", e.data.partNumber);
                    angular.element("#partNumberRelWarningMess").modal("show");
                    e.data.partNumber = "";
                    e.cancel = true;
                }
            } else {
                e.cancel = true;
            }
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.updateDomainRelationRecords();
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.partNumber ) {
                e.newData.partNumber = e.newData.partNumber ? e.newData.partNumber.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            if ( this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer, e);
                e.cancel = defer.promise();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.partNumberRelationListGridContainer, self.partNumberRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.partNumberRelationListGridContainer, self.partNumberRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.partNumberRelationList );
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isUpdated = "T";
            let params = {
                "partNumber":   e.row.data.partNumber,
                "businessUnit": e.row.data.businessUnit
            };
            self.getUpperLevelPartRevListInfo(params, false);
            // self.updateDomainRelationRecords()
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
            this.dataChanged();
        }
    }

    addRow() {
        let dataGrid = getGridInstance(this.partNumberRelationListGridContainer);
        dataGrid.addRow();
        this.dataChangedInGrid();
    }

    deleteData () {
        let dataGrid = getGridInstance( this.partNumberRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.clickYesSoftWarning = this.deleteRow;
            this.clickNoSoftWarning = null;
            angular.element("#partNumberRelWarningYesNoMess").modal("show");
        }
    }

    deleteRow ( ) {
        let dataGrid = getGridInstance(this.partNumberRelationListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].partNumber) {
                let index = this.getDomainRelationRecordIndexByGivenField("partNumber", rows[0].partNumber, "U");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.getUpperPartExportRelData();
            this.dataChangedInGrid();
        }
    }

    openGridLowerPartNumberFieldModal() {
        this.selectMultiple = true;
        this.isFromLower = true;
        openPartNumberFindForm(this, true);
    }

    openGridSinglePartNumberFieldModal() {
        this.selectMultiple = true;
        this.isFromLower = false;
        openPartNumberFindForm(this, true);
    }

    openGridMultiplePartNumberFieldModal() {
        this.selectMultiple = true;
        this.isFromLower = false;
        openPartNumberFindForm(this, false);
    }

    openGridUpperPartFieldModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            this.selectMultiple = false;
            this.isFromLower = false;
            let datagrid = getGridInstance(this.partNumberRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            openPartNumberFindForm(this, false);
        }
    }

    partNumberFindFormGridClickOK(selectedRowData) {
        angular.element("#partNumberQuery").modal("hide");
        let listTobeSend = this.isFromLower ? this.lowerPartNumberRelationList :  this.partNumberRelationList;
        if (selectedRowData && !this.selectMultiple) {
            if (selectedRowData && selectedRowData[0].partNumber) {
                if (!this.checkIfSameRecordExist(listTobeSend, selectedRowData[0].partNumber)) {
                    this.gridDataKey.partNumber = selectedRowData[0].partNumber;
                    this.gridDataKey.partDesc = selectedRowData[0].partDesc;
                    this.gridDataKey.isUpdated = "T";
                    this.gridDataKey.partType = "A";
                    this.curretntlyWorkedOnUpperPartRow = this.gridDataKey;
                    this.selectMultiple = false;
                    this.dataChangedInGrid();
                    if (!this.isFromLower) {
                        this.updateDomainRelationRecords();
                        this.getUpperLevelPartRevListInfo(selectedRowData[0], false);
                    } else {
                        this.updateDomainRelationRecordsForLower();
                    }
                } else {
                    this.pnElRelWarningClickOk = null;
                    this.warningMessage = this.vari[0].PART_NUMBER_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[0].partNumber);
                    angular.element("#partNumberRelWarningMess").modal("show");
                }
            }
        } else if (selectedRowData && selectedRowData.length > 0 && this.selectMultiple) {
            let duplicatePnArray = [];
            this.newlyAddedPnArray = [];
            for (let i = 0;i < selectedRowData.length;i++) {
                if (!this.checkIfSameRecordExist(listTobeSend, selectedRowData[i].partNumber)) {
                    let row = {
                        "acExportLicenseDetailPk": 0,
                        "detailElsn":              0,
                        "elsn":                    this.domain.currentSelectedRecord.elsn,
                        "revision":                0,
                        "recordType":              (this.isFromLower ? "P" : "U"),
                        "partNumber":              selectedRowData[i].partNumber,
                        "partType":                "A",
                        "loginid":                 "",
                        "permission":              "T",
                        "countryCode":             "",
                        "countryName":             "",
                        "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                        "dateModified":            null,
                        "whoModified":             this.userData.loginId,
                        "isUpdated":               "T",
                        // "isDeleted":                 "F"
                    };
                    listTobeSend.push(row);
                    let pnObj = {
                        "partNumber":   selectedRowData[i].partNumber,
                        "businessUnit": selectedRowData[i].businessUnit
                    };
                    this.newlyAddedPnArray.push(pnObj);
                } else {
                    duplicatePnArray.push(selectedRowData[i].partNumber);
                }
            }

            if (duplicatePnArray.length > 0) {
                this.pnElRelWarningClickOk = null;
                this.warningMessage = this.vari[0].PART_NUMBER_RECORD_EXPORT_REL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", duplicatePnArray.join());
                angular.element("#partNumberRelWarningMess").modal("show");
                this.pnElRelWarningClickOk = this.checkForUpperPartRevForEachPn;
            } else {
                if (this.isFromLower) {
                    this.updateDomainRelationRecordsForLower();
                } else {
                    this.checkForUpperPartRevForEachPn();
                }
            }

            gridSaveEditData(this.partNumberRelationListGridContainer);
            this.dataChangedInGrid();
            this.updateDomainRelationRecords();
        }
    }

    checkIfSameRecordExist(gridList, valueToBeMatched) {
        for (let i = 0;i < gridList.length;i++) {
            if (valueToBeMatched == gridList[i].partNumber) {
                return true;
            }
        }
        return false;
    }

    updateDomainRelationRecords() {
        if (this.domain.exportLicenseRelations) {
            for (let i = 0;i < this.partNumberRelationList.length;i++) {
                if (this.partNumberRelationList[i].acExportLicenseDetailPk == 0 && this.partNumberRelationList[i].partNumber && !this.partNumberRelationList[i].alreadyAdded) {
                    this.domain.exportLicenseRelations.push(this.partNumberRelationList[i]);
                    this.partNumberRelationList[i].alreadyAdded = true;
                } else if (this.partNumberRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.partNumberRelationList[i].acExportLicenseDetailPk, "U")] = this.partNumberRelationList[i];
                }
            }
        }
    }

    updateDomainRelationRecordsForLower() {
        if (this.domain.exportLicenseRelations) {
            for (let i = 0;i < this.lowerPartNumberRelationList.length;i++) {
                if (this.lowerPartNumberRelationList[i].acExportLicenseDetailPk == 0 && this.lowerPartNumberRelationList[i].partNumber) {
                    this.domain.exportLicenseRelations.push(this.lowerPartNumberRelationList[i]);
                } else if (this.lowerPartNumberRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.lowerPartNumberRelationList[i].acExportLicenseDetailPk, "P")] = this.lowerPartNumberRelationList[i];
                }
            }
        }
    }

    getDomainRelationRecordIndexByGivenField(fieldName, fieldValue, recordType) {
        for (let i = 0;i < this.domain.exportLicenseRelations.length;i++) {
            if (fieldValue == this.domain.exportLicenseRelations[i][fieldName] && this.domain.exportLicenseRelations[i].recordType == recordType) {
                return i;
            }
        }
        return null;
    }

    getUpperLevelPartRevListInfo(partNumberRecord, isFromMultiple) {
        let params = {
            "workOrder":    "N/A",
            "businessUnit": partNumberRecord.businessUnit,
            "partNumber":   partNumberRecord.partNumber
        };
        this.dataService.getTraceableBOMUpper( params ).then ( ( data ) => {
            $log.info( "getTraceableBOMUpper: ", data );
            if ( data.data.message ) {
                this.pnElRelWarningClickOk = null;
                this.warningMessage = this.getVariMessage( data.data.message );
                angular.element( '#partNumberRelWarningMess' ).modal( 'show' );
            } else {
                if ( data.data.snBOMUpperList.length > 0 ) {
                    this.snBOMUpperList = data.data.snBOMUpperList;
                    // this.bomPartRevExits = true;
                    angular.element( '#bomPartRevisionModal' ).modal( 'show' );
                    this.bomPartRevGridConfig = this.getBomPartRevisionGrid();
                } else {
                    if (isFromMultiple && this.newlyAddedPnArray.length > 0) {
                        this.checkForUpperPartRevForEachPn();
                    }
                }
            }
        } );
    }

    cancelPartRevSelectOrLowerLevelAdd() {
        this.curretntlyWorkedOnUpperPartRow.partType = "D";
        if (this.selectMultiple) {
            this.checkForUpperPartRevForEachPn();
        }
    }

    getAllLowerLevelPartList() {
        if (this.BOMPartRevRowSelectedData && this.BOMPartRevRowSelectedData.ulPartNumber) {
            let record = this.BOMPartRevRowSelectedData;
            let params = {
                "businessUnit": record.businessUnit,
                "ulPartNumber": record.ulPartNumber,
                "ulsn":         record.ulsn,
                "ulRev":        record.ulRev
            };
            this.dataService.getAllLowerLevelPartList( params ).then ( ( data ) => {
                $log.info( "getTraceableBOMUpper: ", data );
                if ( data.data.message ) {
                    this.pnElRelWarningClickOk = null;
                    this.warningMessage = this.getVariMessage( data.data.message );
                    angular.element( '#partNumberRelWarningMess' ).modal( 'show' );
                } else {
                    if ( data.data.snLowerBomList.length > 0 ) {
                        this.newLowerPartList = data.data.snLowerBomList;
                        this.lowerPnAddMessage = this.vari[0].ADD_LOWER_LEVEL_IDENTURE_BOM;
                        angular.element( '#lowerPartAddWarningModal' ).modal( 'show' );
                    } else {
                        this.curretntlyWorkedOnUpperPartRow.partType = "D";
                        if (this.selectMultiple) {
                            this.checkForUpperPartRevForEachPn();
                        }
                    }
                }
            } );
        }
    }

    addLowerPn() {
        this.convertToLowerLevelGridObject(this.newLowerPartList);
    }

    convertToLowerLevelGridObject(lowerPartList) {
        if (lowerPartList) {
            let singleLowerPartList = [];
            for (let item of lowerPartList) {
                let found = false;
                for (let item1 of singleLowerPartList) {
                    if (item.partNumber == item1.partNumber) {
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    singleLowerPartList.push(item);
                }
            }
            let duplicatePnArray = [];
            for (let i = 0;i < singleLowerPartList.length;i++) {
                if (!this.checkIfSameRecordExist(this.lowerPartNumberRelationList, singleLowerPartList[i].partNumber)) {
                    let row = {
                        "acExportLicenseDetailPk": 0,
                        "detailElsn":              0,
                        "elsn":                    this.domain.currentSelectedRecord.elsn,
                        "revision":                0,
                        "recordType":              "P",
                        "partNumber":              singleLowerPartList[i].partNumber,
                        "partDesc":                singleLowerPartList[i].partDesc,
                        "partType":                null,
                        "loginid":                 "",
                        "permission":              "T",
                        "countryCode":             "",
                        "countryName":             "",
                        "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                        "dateModified":            null,
                        "whoModified":             this.userData.loginId,
                        "isUpdated":               "T",
                        // "isDeleted":                 "F"
                    };
                    this.lowerPartNumberRelationList.push(row);
                } else {
                    duplicatePnArray.push(singleLowerPartList[i].partNumber);
                }
            }

            if (duplicatePnArray.length > 0) {
                this.pnElRelWarningClickOk = null;
                this.warningMessage = this.vari[0].PART_NUMBER_RECORD_EXPORT_REL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", duplicatePnArray.join(', '));
                angular.element("#partNumberRelWarningMess").modal("show");
                if (this.selectMultiple) {
                    this.pnElRelWarningClickOk = this.checkForUpperPartRevForEachPn;
                }
            } else {
                if (this.selectMultiple) {
                    this.checkForUpperPartRevForEachPn();
                }
            }

            gridSaveEditData(this.lowerPartNumberRelationListGridContainer);
            this.dataChangedInGrid();
            this.updateDomainRelationRecordsForLower();
        }
    }

    getLowerPartExportRelData() {
        this.lowerPartNumberRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getLowerPartRecordsFromDomain) : [];
        this.lowerOrignalGridData = [];
        this.lowerOrignalGridData = angular.copy(this.lowerPartNumberRelationList);
    }

    lowerPartNumberExportRelGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicensePartNumberRelService.getLowerPartExportRelListColumn( this.vari[0]);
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
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // var dataGrid = getGridInstance( self.partNumberRelationListGridContainer );
            // var keys = dataGrid.getSelectedRowKeys();
            // if ( keys.length == 0) {
            //     self.selectedRelationIndex = 0;
            //     e.component.selectRowsByIndexes( 0 );
            // } else {
            //     e.component.selectRowsByIndexes(this.newRecIndex);
            // }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridLowerPartFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.partNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.isUpdated = "T";
                                    let params = {
                                        "partNumber":   options.data.partNumber,
                                        "businessUnit": options.data.businessUnit
                                    };
                                    self.getUpperLevelPartRevListInfo(params, false);
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridLowerPartFieldModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'partNumber' ) {
                e.editorElement.addClass( "uppercase" );
                self.columnValueChanged(e, "partNumber");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data && (e.data.acExportLicenseDetailPk > 0 || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
            if (e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit) {
                e.component.columnOption("partNumber", "allowEditing", true);
            } else {
                e.component.columnOption("partNumber", "allowEditing", false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            e.data.acExportLicenseDetailPk = 0,
            e.data.detailElsn = 0,
            e.data.elsn = this.domain.currentSelectedRecord.elsn,
            e.data.revision = 0,
            e.data.recordType = "P",
            e.data.partNumber = "",
            e.data.partType = null,
            e.data.loginid = "",
            e.data.permission = "T",
            e.data.countryCode = "",
            e.data.dateModified = null,
            e.data.whoModified = this.userData.loginId,
            e.data.isUpdated = "T";
            e.component.columnOption("partNumber", "allowEditing", true);
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.partNumber || e.data.partNumber === "" && e.data.partNumber !== "") {
                e.data.partNumber = angular.uppercase(e.data.partNumber);
            }
            if (e.data.partNumber) {
                if (!this.checkIfSameRecordExist(this.lowerPartNumberRelationList, e.data.partNumber)) {
                    this.updateDomainRelationRecordsForLower();
                    e.cancel = false;
                } else {
                    this.pnElRelWarningClickOk = null;
                    this.warningMessage = this.vari[0].PART_NUMBER_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", e.data.partNumber);
                    angular.element("#partNumberRelWarningMess").modal("show");
                    e.data.partNumber = "";
                    e.cancel = true;
                }
            } else {
                e.cancel = true;
            }
        };
        gridConfig['onRowInserted'] = (e) => {
            this.updateDomainRelationRecordsForLower();
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.partNumber ) {
                e.newData.partNumber = e.newData.partNumber ? e.newData.partNumber.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            // $log.info( 'onRowRemoving', e );
            // if ( this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            //     let defer = $.Deferred();
            //     this.deleteLowerRow( e.data, defer, e);
            //     e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.lowerPartNumberRelationListGridContainer, self.lowerPartNumberRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.lowerPartNumberRelationListGridContainer, self.lowerPartNumberRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.lowerPartNumberRelationList );
        };
        return gridConfig;
    }

    // columnValueChanged(e, fieldName){
    //     let self = this;
    //     e.editorOptions.onValueChanged = function (args) {
    //         $log.info('onValueChanged', args);
    //         e.row.data[fieldName] = args.value;
    //         e.row.data.isUpdated = "T";
    //         self.dataChangedInGrid();
    //         // self.updateDomainRelationRecords()
    //     };
    // }

    // dataChangedInGrid () {
    //     if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
    //         this.isGridDataModified = true;
    //         this.dataChanged();
    //     }
    // }

    addLowerRow() {
        let dataGrid = getGridInstance(this.lowerPartNumberRelationListGridContainer);
        dataGrid.addRow();
        this.dataChangedInGrid();
    }

    deleteLowerData () {
        let dataGrid = getGridInstance( this.lowerPartNumberRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.clickYesSoftWarning = this.deleteLowerRow;
            this.clickNoSoftWarning = null;
            angular.element("#partNumberRelWarningYesNoMess").modal("show");
        }
    }

    deleteLowerRow ( ) {
        let dataGrid = getGridInstance(this.lowerPartNumberRelationListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].partNumber) {
                let index = this.getDomainRelationRecordIndexByGivenField("partNumber", rows[0].partNumber, "P");
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.getLowerPartExportRelData();
            this.dataChangedInGrid();
        }
    }

    openGridLowerPartFieldModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            let datagrid = getGridInstance(this.lowerPartNumberRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            openPartNumberFindForm(this, true);
            this.selectMultiple = false;
            this.isFromLower = true;
        }
    }

    getBomPartRevisionGrid (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicensePartNumberRelService.getBomPartRevListColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
            }
        };
        return gridConfig;
    }

    // handle mutiple partNumber insert Start

    checkForUpperPartRevForEachPn() {
        if (!angular.equals(this.mutliplePnCurrentRec, {})) {
            this.newlyAddedPnArray.splice(this.newlyAddedPnArray.indexOf(this.mutliplePnCurrentRec), 1);
        }
        for (let i = 0;i < this.newlyAddedPnArray.length;i++) {
            this.mutliplePnCurrentRec = this.newlyAddedPnArray[i];
            this.curretntlyWorkedOnUpperPartRow = this.partNumberRelationList.find(rec => rec.partNumber == this.mutliplePnCurrentRec.partNumber);
            this.getUpperLevelPartRevListInfo(this.newlyAddedPnArray[i], true);
            return;
        }
        this.mutliplePnCurrentRec = {};
        this.selectMultiple = false;
    }

    // handle mutiple partNumber insert End

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ExportLicensePartNumberRelController;
