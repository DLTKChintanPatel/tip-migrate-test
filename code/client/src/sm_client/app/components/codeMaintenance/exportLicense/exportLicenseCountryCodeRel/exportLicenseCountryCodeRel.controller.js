// LINT_TAG 59DF9D175D8B2D88A8457C102E8C26AB4DB9A1E7708A70EF925FB9C5F375E71F
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow, gridSaveEditData } from './../../../grid/grid.controller';
import { openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';

class ExportLicenseCountryCodeRelController extends ExportLicenseController {
    constructor(exportLicenseCountryCodeRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, $compile, messageDialogBoxService) {
        super('exportLicenseCountryCodeRel', dataService, exportlicensedomain, exportLicenseCountryCodeRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseCountryCodeRelService = exportLicenseCountryCodeRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.$compile = $compile;

        this.countryCodeRelationListGridContainer = this.enums.COUNTRY_CODE_EXPORT_REL_LIST_GRID_CONTAINER;
        this.countryCodeRelationListGenericName = this.enums.COUNTRY_CODE_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.countryCodeRelationList = [];
        this.countryCodeRelationListGridConfig = null;
        this.initData();

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initData();
            getGridInstance(self.countryCodeRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on( 'RELOAD_DATA', function ( event, arg ) {
            self.initData();
            getGridInstance(self.countryCodeRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.initData();
            getGridInstance(self.countryCodeRelationListGridContainer).cancelEditData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseCountryCodeRel tip:logout");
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

        this.loadGridData();
    }

    initData() {
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.disableDeleteButton = false;
        this.gridDataKey = {};
        this.isGridDataModified = false;
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        // this.getDispCodeList();
        this.getCountryCodeExportRelData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.countryCodeRelationListGridConfig = this.countryCodeExportRelGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        // this.domain.accessType != "E"
        if (!this.domain.currentSelectedRecord || this.domain.accessType != "E"  || this.domain.currentSelectedRecord.rstatus != "A" ||
        this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
        !(this.userData.menuAccessMap.ACtsCountryCode746 && this.userData.menuAccessMap.ACtsCountryCode746.accessType == "E")) {
            this.isScreenReadOnlyGrid = true;
        }
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
    }

    getCountryCodeExportRelData() {
        this.countryCodeRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = angular.copy(this.countryCodeRelationList);
    }

    countryCodeExportRelGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCountryCodeExportRelListColumn( this.vari[0]);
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
            // var dataGrid = getGridInstance( self.countryCodeRelationListGridContainer );
            // var keys = dataGrid.getSelectedRowKeys();
            // if ( keys.length == 0) {
            //     self.selectedRelationIndex = 0;
            //     e.component.selectRowsByIndexes( 0 );
            //     // if (!self.countryCodeRelationList[0] || self.countryCodeRelationList[0].acExportLicenseDetailPk == 0 ) {
            //     //     self.disableDeleteButton = true;
            //     // } else if(self.countryCodeRelationList[0].acExportLicenseDetailPk > 0) {
            //     //     self.disableDeleteButton = false;
            //     // }
            // } else {
            //     e.component.selectRowsByIndexes(this.newRecIndex);
            //     // if (!self.countryCodeRelationList[self.newRecIndex] || self.countryCodeRelationList[self.newRecIndex].acExportLicenseDetailPk == 0 ) {
            //     //     self.disableDeleteButton = true;
            //     // } else if(self.countryCodeRelationList[self.newRecIndex].acExportLicenseDetailPk > 0) {
            //     //     self.disableDeleteButton = false;
            //     // }
            // }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'countryCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.countryCode) {
                            container.append(`${options.data.countryCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" style="pointer-events: auto;cursor:pointer" ng-click="vm.openGridCountryCodeFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.countryCode,
                                "maxLength": 3,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    options.data.isUpdated = "T";
                                    self.dataChangedInGrid();
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "ng-click="vm.openGridCountryCodeFieldModal(${options.rowIndex})">`;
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
            // if ( e.dataField == 'countryCode' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 3;
            //     self.columnValueChanged(e, "countryCode");
            // }
            // // }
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
            // if (e.data && (e.data.acExportLicenseDetailPk == 0 ) ) {
            //     self.disableDeleteButton = true;
            // } else {
            //     self.disableDeleteButton = false;
            // }
            if (e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit) {
                e.component.columnOption("countryCode", "allowEditing", true);
            } else {
                e.component.columnOption("countryCode", "allowEditing", false);
            }
            // if ( self.isGridDataModified == false) {
            // self.newRecIndex = self.countryCodeRelationList.indexOf(e.data);
            // e.component.selectRowsByIndexes(self.newRecIndex);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.isGridDataModified == false) {
            // let data =  e.selectedRowsData.length > 0? e.selectedRowsData[0] : null;
            // if(data){
            //     self.selectedRelationIndex = self.countryCodeRelationList.indexOf(data);

            // }
            // else{
            //     self.selectedRelationIndex = self.countryCodeRelationList.length-1;
            // }
            // }
            // else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndex);
            // }
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            e.data.acExportLicenseDetailPk = 0,
            e.data.detailElsn = 0,
            e.data.elsn = this.domain.currentSelectedRecord.elsn,
            e.data.revision = 0,
            e.data.recordType = "C",
            e.data.partNumber = null,
            e.data.partType = null,
            e.data.loginid = "",
            e.data.permission = "T",
            e.data.countryCode = "",
            e.data.dateModified = null,
            e.data.whoModified = this.userData.loginId,
            e.data.isUpdated = "T";
            e.component.columnOption("countryCode", "allowEditing", true);
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.countryCode || e.data.countryCode === "" && e.data.countryCode !== "") {
                e.data.countryCode = angular.uppercase(e.data.countryCode);
            }
            if (e.data.countryCode) {
                if (!this.checkIfSameRecordExist(e.data.countryCode)) {
                    this.updateDomainRelationRecords();
                    e.cancel = false;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", e.data.countryCode);
                    angular.element("#countryCodeRelWarningMess").modal("show");
                    e.data.countryCode = "";
                    e.cancel = true;
                }
            } else {
                // if(!e.data.countryCode){
                //     this.warningMessage = 'Country code cannot be left blank.';
                // }
                // angular.element('#countryCodeRelWarningMess').modal('show');
                e.cancel = true;
            }
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.updateDomainRelationRecords();
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.countryCode ) {
                e.newData.countryCode = e.newData.countryCode ? e.newData.countryCode.toUpperCase() : null;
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
        gridConfig.stateStoring = initGridStateStoring( self, self.countryCodeRelationListGridContainer, self.countryCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.countryCodeRelationListGridContainer, self.countryCodeRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.countryCodeRelationList );
        };
        return gridConfig;
    }

    getCountryCodeExportRelListColumn(lang) {
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'countryCode',
                "allowEditing":    true,
                "caption":         lang.COUNTRY_CODE,
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang.COUNTRY_CODE_REQUIRED
                    }
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'countryName',
                "allowEditing": false,
                "caption":      lang.COUNTRY_NAME,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "cssClass":     'readonly',
                // calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isUpdated = "T";
            self.dataChangedInGrid();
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
        let dataGrid = getGridInstance(this.countryCodeRelationListGridContainer);
        dataGrid.addRow();
        this.dataChangedInGrid();
    }

    deleteData () {
        let dataGrid = getGridInstance( this.countryCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.clickYesSoftWarning = this.deleteRow;
            this.clickNoSoftWarning = null;
            angular.element("#countryCodeRelWarningYesNoMess").modal("show");
        }
    }

    deleteRow ( ) {
        let dataGrid = getGridInstance(this.countryCodeRelationListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].countryCode) {
                let index = this.getDomainRelationRecordIndexByGivenField("countryCode", rows[0].countryCode);
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.getCountryCodeExportRelData();
            this.dataChangedInGrid();
        }
    }

    openGridSingleCountryCodeFieldModal() {
        this.selectMultiple = true;
        angular.element("#countryCodeQuery").modal("show");
        openCountryCodeFindForm(this, false);
    }

    openGridMultipleCountryCodeFieldModal() {
        this.selectMultiple = true;
        angular.element("#countryCodeQuery").modal("show");
        openCountryCodeFindForm(this, true);
    }

    openGridCountryCodeFieldModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            this.selectMultiple = false;
            let datagrid = getGridInstance(this.countryCodeRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            angular.element("#countryCodeQuery").modal("show");
            openCountryCodeFindForm(this, false);
        }
    }

    countryCodeFindFormGridClickOK(selectedRowData) {
        angular.element("#countryCodeQuery").modal("hide");
        if (selectedRowData && !this.selectMultiple) {
            if (selectedRowData && selectedRowData[0].countryCode) {
                if (!this.checkIfSameRecordExist(selectedRowData[0].countryCode)) {
                    this.gridDataKey.countryCode = selectedRowData[0].countryCode;
                    this.gridDataKey.countryName = selectedRowData[0].countryName;
                    this.gridDataKey.isUpdated = "T";
                    this.dataChangedInGrid();
                    this.updateDomainRelationRecords();
                    this.selectMultiple = false;
                }
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[0].countryCode);
                angular.element("#countryCodeRelWarningMess").modal("show");
            }
        } else if (selectedRowData && selectedRowData.length > 0 && this.selectMultiple) {
            this.selectMultiple = false;
            let duplicateCountryArray = [];
            for (let i = 0;i < selectedRowData.length;i++) {
                if (!this.checkIfSameRecordExist(selectedRowData[i].countryCode)) {
                    let row = {
                        "acExportLicenseDetailPk": 0,
                        "detailElsn":              0,
                        "elsn":                    this.domain.currentSelectedRecord.elsn,
                        "revision":                0,
                        "recordType":              "C",
                        "partNumber":              null,
                        "partType":                null,
                        "loginid":                 "",
                        "permission":              "T",
                        "countryCode":             selectedRowData[i].countryCode,
                        "countryName":             selectedRowData[i].countryName,
                        "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                        "dateModified":            null,
                        "whoModified":             this.userData.loginId,
                        "isUpdated":               "T",
                        // "isDeleted":                 "F"
                    };
                    this.countryCodeRelationList.push(row);
                } else {
                    duplicateCountryArray.push(selectedRowData[i].countryCode);
                }
            }
            if (duplicateCountryArray.length > 0) {
                this.warningMessage = this.vari[0].DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", duplicateCountryArray.join());
                angular.element("#countryCodeRelWarningMess").modal("show");
            }

            gridSaveEditData(this.countryCodeRelationListGridContainer);
            this.dataChangedInGrid();
            this.updateDomainRelationRecords();
        }
    }

    updateDomainRelationRecords() {
        if (this.domain.exportLicenseRelations) {
            for (let i = 0;i < this.countryCodeRelationList.length;i++) {
                if (this.countryCodeRelationList[i].acExportLicenseDetailPk == 0 && this.countryCodeRelationList[i].countryCode && !this.countryCodeRelationList[i].alreadyAdded) {
                    this.domain.exportLicenseRelations.push(this.countryCodeRelationList[i]);
                    this.countryCodeRelationList[i].alreadyAdded = true;
                } else if (this.countryCodeRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.countryCodeRelationList[i].acExportLicenseDetailPk)] = this.countryCodeRelationList[i];
                }
            }
        }
    }

    getDomainRelationRecordIndexByGivenField(fieldName, fieldValue) {
        for (let i = 0;i < this.domain.exportLicenseRelations.length;i++) {
            if (fieldValue == this.domain.exportLicenseRelations[i][fieldName] && this.domain.exportLicenseRelations[i].recordType == "C") {
                return i;
            }
        }
        return null;
    }

    checkIfSameRecordExist(valueToBeMatched) {
        for (let i = 0;i < this.countryCodeRelationList.length;i++) {
            if (valueToBeMatched == this.countryCodeRelationList[i].countryCode) {
                return true;
            }
        }
        return false;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // if ( this.isGridDataModified) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#countryCodeRelWarningMess' ).modal( 'show' );
                // }
                // this.updateDomainRelationRecords();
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

export default ExportLicenseCountryCodeRelController;
