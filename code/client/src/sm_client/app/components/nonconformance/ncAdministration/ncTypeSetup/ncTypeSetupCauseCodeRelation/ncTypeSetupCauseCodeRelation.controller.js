// LINT_TAG 7E53E3BF4A98C98606A9056FA1138A78063D6BF7B0E00EE03D8E9067E571F278
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import { openCauseCodeFindForm } from '../../../../common/causeCodeFindForm/causeCodeFindForm.controller';

class ncTypeSetupCauseCodeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupCauseCodeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('ncTypeSetupCauseCodeRelation', dataService, nctypesetupdomain, ncTypeSetupCauseCodeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCauseCodeRelationService = ncTypeSetupCauseCodeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        this.ncTypeCauseCodeRelationListGridContainer = this.enums.CAUSE_CODE_NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeCauseCodeRelationListGenericName = this.enums.CAUSE_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncTypeCauseCodeRelationList = [];
        this.ncTypeCauseCodeRelationListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.gridDataKey = {};

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.ncTypeCauseCodeRelationListGridConfig = self.causeCodeToNcTypeGetGridConfig( self );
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

        this.getCauseCodeList().then(() =>{
            this.getNcTypeToCauseCodeTypeListData();
        });

        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.ncTypeCauseCodeRelationListGridConfig = this.causeCodeToNcTypeGetGridConfig( this );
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

    getNcTypeToCauseCodeTypeListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "typeCode":     this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupCauseCodeRelationService.getNcTypeToCauseCodeList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#causeCodeWarningMess").modal("show");
                } else {
                    this.ncTypeCauseCodeRelationList = data.ncTypeToCauseCodeList ? data.ncTypeToCauseCodeList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.ncTypeCauseCodeRelationList);
                }
            });
        }
    }

    causeCodeToNcTypeGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCauseCodeToNcTypeListColumn( this.vari[0]);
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
            var dataGrid = getGridInstance( self.ncTypeCauseCodeRelationListGridContainer );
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
                if ( col.dataField === 'causeCode' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.causeCodeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'causeCode',
                        "displayExpr": 'causeCode'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'causeCode' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 3;
                self.columnValueChanged(e, "causeCode");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.ncTypeCauseCodeRelationList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("causeCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("causeCode", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.ncTypeCauseCodeRelationList.indexOf(e.data);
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
                    self.selectedRelationIndex = self.ncTypeCauseCodeRelationList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.ncTypeCauseCodeRelationList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.causeCode ) {
                e.newData.causeCode = e.newData.causeCode ? e.newData.causeCode.toUpperCase() : null;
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
        gridConfig.stateStoring = initGridStateStoring( self, self.ncTypeCauseCodeRelationListGridContainer, self.ncTypeCauseCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncTypeCauseCodeRelationListGridContainer, self.ncTypeCauseCodeRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getCauseCodeToNcTypeListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'causeCode',
                "allowEditing": true,
                "caption":      lang.CAUSE_CODE,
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
        this.ncTypeCauseCodeRelationList = angular.copy(this.orignalGridData);
        getGridInstance(this.ncTypeCauseCodeRelationListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "ncTypeCcCdRelPk":  0,
            "ncType":           this.domain.ncType.typeCode,
            "causeCode":        "",
            "origBusinessUnit": "",
            "businessUnit":     this.domain.ncType.businessUnit,
            "isNew":            "T",
            "isEdited":         "F",
            "isDelete":         "F"
        };
        this.ncTypeCauseCodeRelationList.push(row);
        this.selectedRelationIndex = this.ncTypeCauseCodeRelationList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.ncTypeCauseCodeRelationListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    saveData (ncTypeCauseCodeRelationList) {
        let error = false;
        for (let i = 0;i < ncTypeCauseCodeRelationList.length;i++) {
            if (!this.ncTypeCauseCodeRelationList[i].causeCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_CAUSE_CODE;
                angular.element( "#causeCodeWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < ncTypeCauseCodeRelationList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && ncTypeCauseCodeRelationList[i].isEdited == "T" && !error;j++) {
                    if ( this.orignalGridData[j].causeCode == ncTypeCauseCodeRelationList[i].causeCode) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST;
                        angular.element( "#causeCodeWarningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "ncTypeToCauseCodeRelationList": ncTypeCauseCodeRelationList,
                "businessUnit":                  this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupCauseCodeRelationService.createUpdateDeleteNcTypeToCauseCodeList( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_CAUSE_CODE_EXIST;
                    } else if ( data.message == "INVALID_CAUSE_CODE" ) {
                        this.warningMessage = this.vari[0].INVALID_CAUSE_CODE;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#causeCodeWarningMess" ).modal( "show" );
                } else {
                    this.getNcTypeToCauseCodeTypeListData();
                    getGridInstance( this.ncTypeCauseCodeRelationListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.ncTypeCauseCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.ncTypeCauseCodeRelationListGridContainer, row );
                gridDeleteRow( self.ncTypeCauseCodeRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let ncTypeToCauseCodeArray = [];
            row.isDelete = "T";
            ncTypeToCauseCodeArray.push(row);
            let params = {
                "ncTypeToCauseCodeRelationList": ncTypeToCauseCodeArray,
                "businessUnit":                  this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupCauseCodeRelationService.createUpdateDeleteNcTypeToCauseCodeList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#causeCodeWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.ncTypeCauseCodeRelationListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openMultiSelectCauseCodeFindForm() {
        angular.element("#causeCodeQuery").modal("show");
        openCauseCodeFindForm(this, "NC", true);
    }

    causeCodeFindFormGridMutipleClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.length > 0) {
            for (let i = 0;i < selectedRowData.length;i++) {
                let row = {
                    "ncTypeCcCdRelPk":  0,
                    "ncType":           this.domain.ncType.typeCode,
                    "causeCode":        selectedRowData[i].causeCode,
                    "origBusinessUnit": selectedRowData[i].businessUnit,
                    "businessUnit":     this.domain.ncType.businessUnit,
                    "isNew":            "T",
                    "isEdited":         "F",
                    "isDelete":         "F"
                };
                this.ncTypeCauseCodeRelationList.push(row);
            }
            this.selectedRelationIndex = this.ncTypeCauseCodeRelationList.length - 1;
            this.newRecIndex = this.selectedRelationIndex;
            let dataGrid = getGridInstance(this.ncTypeCauseCodeRelationListGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid();
            this.saveData(this.ncTypeCauseCodeRelationList);
        }
    }

    getCauseCodeList() {
        var deferred = this.$q.defer();
        if (this.domain.causeCodeList && this.domain.causeCodeList.length == 0) {
            let params = {
                "causeCode":     "",
                "causeLongDesc": "",
                "moduleType":    "NC",
                "businessUnit":  this.userData.businessUnit
            };
            this.dataService.findCauseCodeList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#causeCodeWarningMess').modal('show');
                } else {
                    this.domain.causeCodeList = data.data.causeCodeList;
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
                    angular.element( '#causeCodeWarningMess' ).modal( 'show' );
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

export default ncTypeSetupCauseCodeRelationController;