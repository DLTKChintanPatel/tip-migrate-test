// LINT_TAG 219261223E40CF52C97DBE1D1B0FD5FAECE55ECCD6E616FB45D56A78758DC20D
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';

class ncTypeSetupProcessReportTypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupProcessReportTypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupProcessReportTypeRelation', dataService, nctypesetupdomain, ncTypeSetupProcessReportTypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupProcessReportTypeRelationService = ncTypeSetupProcessReportTypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.processReportNcTypeListGridContainer = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER;
        this.processReportNcTypeListGenericName = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.processReportNcTypeList = [];
        this.processReportNcTypeListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.processReportNcTypeListGridConfig = self.approvalGetGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        this.loadGridData();
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getProcReportTypeListData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.processReportNcTypeListGridConfig = this.procReportGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.isNcTypeModuleViewOnly()) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    getProcReportTypeListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "typeCode":     this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupProcessReportTypeRelationService.getNcTypeToNcProcessReportType(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#processReportWarningMess").modal("show");
                } else {
                    this.processReportNcTypeList = data.ncTypeToNcProcessReportList ? data.ncTypeToNcProcessReportList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.processReportNcTypeList);
                }
            });
        }
    }

    procReportGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getNcTypeToProcReportListColumn( this.vari[0]);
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
            var dataGrid = getGridInstance( self.processReportNcTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'ncRptType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.processReportList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'ncRptType',
                        "displayExpr": 'ncRptType'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'ncRptType' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 20;
                self.columnValueChanged(e, "ncRptType");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.processReportNcTypeList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("ncRptType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("ncRptType", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.processReportNcTypeList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                e.cancel = true;
            }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.processReportNcTypeList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.processReportNcTypeList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.ncRptType ) {
                e.newData.ncRptType = e.newData.ncRptType ? e.newData.ncRptType.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            let defer = $.Deferred();
            this.deleteRow( e.data, defer, e);
            e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.processReportNcTypeListGridContainer, self.processReportNcTypeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.processReportNcTypeListGridContainer, self.processReportNcTypeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getNcTypeToProcReportListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ncRptType',
                "allowEditing": true,
                "caption":      lang.REPORT_SETUP_TYPE,
            },
            {
                "alignment":    'center',
                "dataField":    'ncRptIntExt',
                "allowEditing": false,
                "caption":      lang.NC_RPT_INT_EXT,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportNew',
                "allowEditing":       false,
                "caption":            lang.APPLY_TO_NEW,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportNew == "T" || data.allowReportNew == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportSpr',
                "caption":            lang.APPLY_TO_SPR,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportSpr == "T" || data.allowReportSpr == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWpd',
                "caption":            lang.APPLY_TO_WPD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWpd == "T" || data.allowReportWpd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWca',
                "caption":            lang.APPLY_TO_WCA,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWca == "T" || data.allowReportWca == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWd',
                "caption":            lang.APPLY_TO_WD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWd == "T" || data.allowReportWd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWa',
                "caption":            lang.APPLY_TO_WA,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWa == "T" || data.allowReportWa == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWcl',
                "caption":            lang.APPLY_TO_WCL,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWcl == "T" || data.allowReportWcl == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportCls',
                "caption":            lang.APPLY_TO_CLS,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportCls == "T" || data.allowReportCls == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportVd',
                "caption":            lang.APPLY_TO_VD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportVd == "T" || data.allowReportVd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_MODIFIED,
                "dataType":     "date",
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    cancelChange() {
        this.processReportNcTypeList = angular.copy(this.orignalGridData);
        getGridInstance(this.processReportNcTypeListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "ncTypeRptTypeRelPk": 0,
            "ncType":             this.domain.ncType.typeCode,
            "ncRptType":          "",
            "businessUnit":       this.domain.ncType.businessUnit,
            "allowReportNew":     "F",
            "allowReportSpr":     "F",
            "allowReportWca":     "F",
            "allowReportWcl":     "F",
            "allowReportWd":      "F",
            "allowReportWpd":     "F",
            "allowReportWa":      "F",
            "allowReportCls":     "F",
            "allowReportVd":      "F",
            "isNew":              "T",
            "isEdited":           "F",
            "isDelete":           "F"
        };
        this.processReportNcTypeList.push(row);
        this.selectedRelationIndex = this.processReportNcTypeList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.processReportNcTypeListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    saveData () {
        let error = false;
        for (let i = 0;i < this.processReportNcTypeList.length;i++) {
            if (!this.processReportNcTypeList[i].ncRptType) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_REPORT_SETUP_TYPE;
                angular.element( "#processReportWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.processReportNcTypeList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && this.processReportNcTypeList[i].isEdited == "T" && !error;j++) {
                    if ( this.orignalGridData[j].ncRptType == this.processReportNcTypeList[i].ncRptType) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_PROCESS_TYPE_EXIST;
                        angular.element( "#processReportWarningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "ncTypeToNcProcessTypeList": this.processReportNcTypeList,
                "businessUnit":              this.domain.ncType.businessUnit,
                "typeCode":                  this.domain.ncType.typeCode
            };
            this.ncTypeSetupProcessReportTypeRelationService.createUpdateDeleteNcTypeToNcProcReportType( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_PROCESS_TYPE_EXIST;
                    } else if ( data.message == "INVALID_PROCESS_REPORT_TYPE" ) {
                        this.warningMessage = this.vari[0].INVALID_PROCESS_REPORT_TYPE;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#processReportWarningMess" ).modal( "show" );
                } else {
                    this.getProcReportTypeListData();
                    getGridInstance( this.processReportNcTypeListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.processReportNcTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.processReportNcTypeListGridContainer, row );
                gridDeleteRow( self.processReportNcTypeListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let provReportTypeArray = [];
            row.isDelete = "T";
            provReportTypeArray.push(row);
            let params = {
                "ncTypeToNcProcessTypeList": provReportTypeArray,
                "businessUnit":              this.domain.ncType.businessUnit,
                "typeCode":                  this.domain.ncType.typeCode
            };
            this.ncTypeSetupProcessReportTypeRelationService.createUpdateDeleteNcTypeToNcProcReportType( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#processReportWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.processReportNcTypeListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isGridDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#processReportWarningMess' ).modal( 'show' );
                }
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

export default ncTypeSetupProcessReportTypeRelationController;
