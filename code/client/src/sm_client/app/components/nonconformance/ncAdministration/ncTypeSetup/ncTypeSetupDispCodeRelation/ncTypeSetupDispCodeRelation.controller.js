// LINT_TAG C42486E836A886755E7C460F048D11C75C8C5A90A972397D865A2C714118EE0D
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import { openDispositionCodeFindForm } from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';

class ncTypeSetupDispCodeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupDispCodeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('ncTypeSetupDispCodeRelation', dataService, nctypesetupdomain, ncTypeSetupDispCodeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupDispCodeRelationService = ncTypeSetupDispCodeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        this.ncTypeDispCodeRelationListGridContainer = this.enums.DISP_CODE_NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeDispCodeRelationListGenericName = this.enums.DISP_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncTypeDispCodeRelationList = [];
        this.ncTypeDispCodeRelationListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.gridDataKey = {};

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.ncTypeDispCodeRelationListGridConfig = self.approvalGetGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData();
        } );

        this.loadGridData();
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();

        this.getDispCodeList().then(() =>{
            this.getNcTypeToDispCodeTypeListData();
        });

        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.ncTypeDispCodeRelationListGridConfig = this.disCodeToNcTypeGetGridConfig( this );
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

    getNcTypeToDispCodeTypeListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "typeCode":     this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupDispCodeRelationService.getNcTypeToDispositionCodeList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#dispCodeWarningMess").modal("show");
                } else {
                    this.ncTypeDispCodeRelationList = data.ncTypeToDispCodeList ? data.ncTypeToDispCodeList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.ncTypeDispCodeRelationList);
                }
            });
        }
    }

    disCodeToNcTypeGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDispCodeToNcTypeListColumn( this.vari[0]);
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
            var dataGrid = getGridInstance( self.ncTypeDispCodeRelationListGridContainer );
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
                if ( col.dataField === 'disCode' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.disCodeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'disCode',
                        "displayExpr": 'disCode'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'disCode' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 3;
                self.columnValueChanged(e, "disCode");
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.ncTypeDispCodeRelationList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("disCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("disCode", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.ncTypeDispCodeRelationList.indexOf(e.data);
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
                    self.selectedRelationIndex = self.ncTypeDispCodeRelationList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.ncTypeDispCodeRelationList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.disCode ) {
                e.newData.disCode = e.newData.disCode ? e.newData.disCode.toUpperCase() : null;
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
        gridConfig.stateStoring = initGridStateStoring( self, self.ncTypeDispCodeRelationListGridContainer, self.ncTypeDispCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncTypeDispCodeRelationListGridContainer, self.ncTypeDispCodeRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getDispCodeToNcTypeListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'disCode',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "dataType":     "date",
                "caption":      lang.DATE_MODIFIED,
                "cssClass":     'readonly',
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
            if (e.row && e.row.data) {
                e.row.data[fieldName] = args.value;
                e.row.data.isEdited = "T";
                self.dataChangedInGrid();
            }
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    cancelChange() {
        this.ncTypeDispCodeRelationList = angular.copy(this.orignalGridData);
        getGridInstance(this.ncTypeDispCodeRelationListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "ncTypeCcCdRelPk":  0,
            "ncType":           this.domain.ncType.typeCode,
            "disCode":          "",
            "origBusinessUnit": "",
            "businessUnit":     this.domain.ncType.businessUnit,
            "isNew":            "T",
            "isEdited":         "F",
            "isDelete":         "F"
        };
        this.ncTypeDispCodeRelationList.push(row);
        this.selectedRelationIndex = this.ncTypeDispCodeRelationList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.ncTypeDispCodeRelationListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    saveData (ncTypeDispCodeRelationList) {
        let error = false;
        for (let i = 0;i < ncTypeDispCodeRelationList.length;i++) {
            if (!this.ncTypeDispCodeRelationList[i].disCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_DEFECT_CODE;
                angular.element( "#dispCodeWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < ncTypeDispCodeRelationList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && ncTypeDispCodeRelationList[i].isEdited == "T" && !error;j++) {
                    if ( this.orignalGridData[j].disCode == ncTypeDispCodeRelationList[i].disCode) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST;
                        angular.element( "#dispCodeWarningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "ncTypeToDispCodeRelationList": ncTypeDispCodeRelationList,
                "businessUnit":                 this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupDispCodeRelationService.createUpdateDeleteNcTypeToDispCodeList( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DISP_CODE_EXIST;
                    } else if ( data.message == "INVALID_DISP_CODE" ) {
                        this.warningMessage = this.vari[0].INVALID_DEFECT_CODE;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#dispCodeWarningMess" ).modal( "show" );
                } else {
                    this.getNcTypeToDispCodeTypeListData();
                    getGridInstance( this.ncTypeDispCodeRelationListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.ncTypeDispCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.ncTypeDispCodeRelationListGridContainer, row );
                gridDeleteRow( self.ncTypeDispCodeRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let ncTypeToDispCodeArray = [];
            row.isDelete = "T";
            ncTypeToDispCodeArray.push(row);
            let params = {
                "ncTypeToDispCodeRelationList": ncTypeToDispCodeArray,
                "businessUnit":                 this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupDispCodeRelationService.createUpdateDeleteNcTypeToDispCodeList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#dispCodeWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.ncTypeDispCodeRelationListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openMultiSelectDispCodeFindForm() {
        angular.element("#dispositionCodeQuery").modal("show");
        openDispositionCodeFindForm(this, true);
    }

    dispositionCodeFindFormMultipleGridClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.length > 0) {
            for (let i = 0;i < selectedRowData.length;i++) {
                let row = {
                    "ncTypDisCdRelPk":  0,
                    "ncType":           this.domain.ncType.typeCode,
                    "disCode":          selectedRowData[i].disCode,
                    "origBusinessUnit": selectedRowData[i].businessUnit,
                    "businessUnit":     this.domain.ncType.businessUnit,
                    "isNew":            "T",
                    "isEdited":         "F",
                    "isDelete":         "F"
                };
                this.ncTypeDispCodeRelationList.push(row);
            }
            this.selectedRelationIndex = this.ncTypeDispCodeRelationList.length - 1;
            this.newRecIndex = this.selectedRelationIndex;
            let dataGrid = getGridInstance(this.ncTypeDispCodeRelationListGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid();
            this.saveData(this.ncTypeDispCodeRelationList);
        }
    }

    getDispCodeList() {
        var deferred = this.$q.defer();
        if (this.domain.disCodeList && this.domain.disCodeList.length == 0) {
            let params = {
                "disCode":      "",
                "disLongDesc":  "",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findDispositionCodeList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#dispCodeWarningMess').modal('show');
                } else {
                    this.domain.disCodeList = data.data.dispositionCodeList;
                }
                deferred.resolve( [] );
            });
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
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
                    angular.element( '#dispCodeWarningMess' ).modal( 'show' );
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

export default ncTypeSetupDispCodeRelationController;