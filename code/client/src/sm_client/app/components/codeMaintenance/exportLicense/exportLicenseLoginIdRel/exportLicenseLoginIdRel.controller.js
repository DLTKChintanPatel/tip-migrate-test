// LINT_TAG BC2829ED2099011796D82FF60526399B7DFBB8992E85D3AAE2694359CB4BEA70
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class ExportLicenseLoginIdRelController extends ExportLicenseController {
    constructor(exportLicenseLoginIdRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, $compile, messageDialogBoxService) {
        super('exportLicenseLoginIdRel', dataService, exportlicensedomain, exportLicenseLoginIdRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.exportLicenseLoginIdRelService = exportLicenseLoginIdRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.$compile = $compile;

        this.loginIdRelationListGridContainer = this.enums.LOGIN_ID_EXPORT_REL_LIST_GRID_CONTAINER;
        this.loginIdRelationListGenericName = this.enums.LOGIN_ID_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.loginIdRelationList = [];
        this.loginIdRelationListGridConfig = null;
        this.initData();

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            getGridInstance(self.loginIdRelationListGridContainer).cancelEditData();
            self.loadGridData();
        } );

        $scope.$on( 'RELOAD_DATA', function ( event, arg ) {
            self.initData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            getGridInstance(self.loginIdRelationListGridContainer).cancelEditData();
            self.loadGridData();
        } );

        $scope.$on('EXPORT_LICENSE_CHANGED', function (event, arg) {
            self.initData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            getGridInstance(self.loginIdRelationListGridContainer).cancelEditData();
            self.loadGridData();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseLoginIdRel tip:logout");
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
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        // this.getDispCodeList();
        this.getLoginIdExportRelData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.loginIdRelationListGridConfig = this.loginIdExportRelGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        // this.domain.accessType != "E"
        if (!this.domain.currentSelectedRecord || this.domain.accessType != "E"  || this.domain.currentSelectedRecord.rstatus != "A" ||
        this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
        !(this.userData.menuAccessMap.ACtsLoginID746 && this.userData.menuAccessMap.ACtsLoginID746.accessType == "E")) {
            this.isScreenReadOnlyGrid = true;
        }
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
    }

    getLoginIdExportRelData() {
        this.loginIdRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getLoginRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = angular.copy(this.loginIdRelationList);
    }

    loginIdExportRelGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseLoginIdRelService.getListGridColumns( this.vari[0]);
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
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // var dataGrid = getGridInstance( self.loginIdRelationListGridContainer );
            // var keys = dataGrid.getSelectedRowKeys();
            // if ( keys.length == 0 && !this.newRecIndex) {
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
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i>`)(self.scope));
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridLoginIdFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, cellInfo) => {
                        $("<div class='cell-findform-editbox'>")
                            .dxTextBox({
                                "value":     cellInfo.data.loginid,
                                "maxLength": 8,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": function(e) {
                                    cellInfo.setValue(e.value.toLowerCase());
                                    // e.row.data.isUpdated = "T";
                                    let params = {
                                        "loginId":      e.value,
                                        "businessUnit": self.userData.businessUnit,
                                    };
                                    self.dataService.getLoginIdList(params).then(data =>{
                                        if (data.data.message) {
                                            self.warningMessage = data.data.message;
                                            angular.element('#warningMess').modal('show');
                                        } else {
                                            if (data.data.loginIdList && data.data.loginIdList.length > 0) {
                                                let datagrid = getGridInstance(self.loginIdRelationListGridContainer);
                                                let index = self.selectedRelationIndex;
                                                if (self.newRowInserted) {
                                                    index = self.loginIdRelationList.length - 1;
                                                    self.newRowInserted = false;
                                                }
                                                self.gridDataKey = datagrid.getKeyByRowIndex(index);
                                                if (!self.checkIfSameRecordExist(data.data.loginIdList[0].loginId, index)) {
                                                    self.gridDataKey.loginid = data.data.loginIdList[0].loginId;
                                                    self.gridDataKey.firstname = data.data.loginIdList[0].firstName;
                                                    self.gridDataKey.lastname = data.data.loginIdList[0].lastName;
                                                } else {
                                                    self.warningMessage = self.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST;
                                                    self.warningMessage = self.warningMessage.replace("%1%", data.data.loginIdList[0].loginId);
                                                    angular.element("#loginIdRelWarningMess").modal("show");
                                                }
                                            }
                                        }
                                    });
                                    self.dataChangedInGrid();
                                    self.updateDomainRelationRecords();
                                },
                            })
                            .appendTo(cellElement);
                        cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openGridLoginIdFieldModal(${cellInfo.rowIndex})"></i>`)(self.scope));
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'loginid' ) {
            //     e.editorElement.addClass( "lowercase" );
            //     e.editorOptions.maxLength = 8;
            //     self.columnValueChanged(e, "loginid");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            // let index = self.loginIdRelationList.indexOf(e.data);
            // if(index <0){
            //     index = self.loginIdRelationList.length -1;
            // }
            if (e.data && (e.data.acExportLicenseDetailPk > 0 || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
            if (e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit) {
                e.component.columnOption("loginid", "allowEditing", true);
                e.component.columnOption("permission", "allowEditing", true);
            } else {
                e.component.columnOption("loginid", "allowEditing", false);
                e.component.columnOption("permission", "allowEditing", false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // let data =  e.selectedRowsData.length > 0? e.selectedRowsData[0] : null;
            // if(data){
            //     self.selectedRelationIndex = self.loginIdRelationList.indexOf(data);
            // }
            // else{
            //     self.selectedRelationIndex = self.loginIdRelationList.length-1;
            // }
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
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.domain.currentSelectedRecord.businessUnit;
            e.data.acExportLicenseDetailPk = 0,
            e.data.detailElsn = 0,
            e.data.elsn = this.domain.currentSelectedRecord.elsn,
            e.data.revision = 0,
            e.data.recordType = "L",
            e.data.partNumber = null,
            e.data.partType = null,
            e.data.loginid = "",
            e.data.permission = "T",
            e.data.countryCode = "",
            e.data.dateModified = null,
            e.data.whoModified = this.userData.loginId,
            e.data.isUpdated = "T";
            e.component.columnOption("loginid", "allowEditing", true);
            e.component.columnOption("permission", "allowEditing", true);
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.loginid) {
                e.data.loginid = e.data.loginid.toLowerCase();
                if (!this.checkIfSameRecordExist(e.data.loginid)) {
                    this.updateDomainRelationRecords();
                    e.cancel = false;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", e.data.loginid);
                    angular.element("#loginIdRelWarningMess").modal("show");
                    e.data.loginid = "";
                    e.cancel = true;
                }
            }
            // else {
            //     e.cancel = true;
            // }
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.updateDomainRelationRecords();
        };
        // gridConfig.stateStoring = initGridStateStoring( self, self.loginIdRelationListGridContainer, self.loginIdRelationListGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, self, self.loginIdRelationListGridContainer, self.loginIdRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        //     //Add pivot grid button
        //     activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.loginIdRelationList );
        // };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            if ( args.value && fieldName == 'loginid') {
                args.value = args.value.toLowerCase();
            }
            e.row.data[fieldName] = args.value;
            e.row.data.isUpdated = "T";
            self.dataChangedInGrid();
            self.updateDomainRelationRecords();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
            this.dataChanged();
        }
    }

    addRow() {
        this.newRowInserted = true;
        let dataGrid = getGridInstance(this.loginIdRelationListGridContainer);
        dataGrid.addRow();
        dataGrid.saveEditData();
        this.dataChangedInGrid();
    }

    deleteData () {
        let dataGrid = getGridInstance( this.loginIdRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.clickYesSoftWarning = this.deleteRow;
            this.clickNoSoftWarning = null;
            angular.element("#loginIdRelWarningYesNoMess").modal("show");
        }
    }

    deleteRow ( ) {
        let dataGrid = getGridInstance(this.loginIdRelationListGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if ( rows && rows[0] ) {
            rows[0].isDelete = "T";
            if (rows[0].loginid) {
                let index = this.getDomainRelationRecordIndexByGivenField("loginid", rows[0].loginid);
                if (index != null && index >= 0) {
                    this.domain.exportLicenseRelations.splice(index, 1 );
                }
            }
            this.getLoginIdExportRelData();
            this.dataChangedInGrid();
        }
    }

    openGridMultipleLoginIdFieldModal() {
        this.selectMultiple = true;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, true);
    }

    openGridLoginIdFieldModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            this.selectMultiple = false;
            let datagrid = getGridInstance(this.loginIdRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this, false);
        }
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && !this.selectMultiple) {
            if (selectedRowData && selectedRowData[0].loginId) {
                if (!this.checkIfSameRecordExist(selectedRowData[0].loginId)) {
                    this.gridDataKey.loginid = selectedRowData[0].loginId;
                    this.gridDataKey.firstname = selectedRowData[0].firstName;
                    this.gridDataKey.lastname = selectedRowData[0].lastName;
                    this.dataChangedInGrid();
                    this.selectMultiple = false;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[0].loginId);
                    angular.element("#loginIdRelWarningMess").modal("show");
                }
            }
        } else if (selectedRowData && selectedRowData.length > 0 && this.selectMultiple) {
            this.selectMultiple = false;
            let duplicateLoginIdArray = [];
            for (let i = 0;i < selectedRowData.length;i++) {
                if (!this.checkIfSameRecordExist(selectedRowData[i].loginId)) {
                    let row = {
                        "acExportLicenseDetailPk": 0,
                        "detailElsn":              0,
                        "elsn":                    this.domain.currentSelectedRecord.elsn,
                        "revision":                0,
                        "recordType":              "L",
                        "partNumber":              null,
                        "partType":                null,
                        "loginid":                 selectedRowData[i].loginId,
                        "permission":              "T",
                        "countryCode":             "",
                        "countryName":             "",
                        "lastname":                selectedRowData[i].lastName,
                        "firstname":               selectedRowData[i].firstName,
                        "businessUnit":            this.domain.currentSelectedRecord.businessUnit,
                        "dateModified":            null,
                        "whoModified":             this.userData.loginId,
                        "isUpdated":               "T",
                        // "isDeleted":                 "F"
                    };
                    this.loginIdRelationList.push(row);
                } else {
                    duplicateLoginIdArray.push(selectedRowData[i].loginId);
                }
            }
            if (duplicateLoginIdArray.length > 0) {
                this.warningMessage = this.vari[0].DUPLICATE_LOGIN_RECORD_EXPORT_REL_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", duplicateLoginIdArray.join());
                angular.element("#loginIdRelWarningMess").modal("show");
            }
            // this.selectedRelationIndex = this.loginIdRelationList.length - 1;
            // this.newRecIndex = this.selectedRelationIndex;
            //let dataGrid = getGridInstance(this.loginIdRelationListGridContainer);
            // dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid();
            this.updateDomainRelationRecords();
        }
    }

    updateDomainRelationRecords() {
        if (this.domain.exportLicenseRelations) {
            for (let i = 0;i < this.loginIdRelationList.length;i++) {
                if (this.loginIdRelationList[i].acExportLicenseDetailPk == 0 && !this.loginIdRelationList[i].alreadyAddedLoginId) {
                    this.domain.exportLicenseRelations.push(this.loginIdRelationList[i]);
                    this.loginIdRelationList[i].alreadyAddedLoginId = true;
                } else if (this.loginIdRelationList[i].acExportLicenseDetailPk > 0) {
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByGivenField("acExportLicenseDetailPk", this.loginIdRelationList[i].acExportLicenseDetailPk)] = this.loginIdRelationList[i];
                }
            }
        }
    }

    getDomainRelationRecordIndexByGivenField(fieldName, fieldValue) {
        for (let i = 0;i < this.domain.exportLicenseRelations.length;i++) {
            if (fieldValue == this.domain.exportLicenseRelations[i][fieldName] && this.domain.exportLicenseRelations[i].recordType == "L") {
                return i;
            }
        }
        return null;
    }

    checkIfSameRecordExist(valueToBeMatched, changedIndex) {
        for (let i = 0;i < this.loginIdRelationList.length;i++) {
            if (changedIndex != null && i == changedIndex) {
                continue;
            }
            if (valueToBeMatched == this.loginIdRelationList[i].loginid) {
                return true;
            }
        }
        return false;
    }

    drilldownLoginId(index) {
        let datagrid = getGridInstance(this.loginIdRelationListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginid, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    viewInfoDrilldown ( value, caption, type ) {
        //caption is the title for said drilldown
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown( this, caption, params );
        }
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
                //     angular.element( '#loginIdRelWarningMess' ).modal( 'show' );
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

export default ExportLicenseLoginIdRelController;
