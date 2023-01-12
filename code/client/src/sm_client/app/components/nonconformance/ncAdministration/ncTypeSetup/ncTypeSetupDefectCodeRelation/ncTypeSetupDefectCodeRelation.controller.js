// LINT_TAG 3D6FF9C1157968A4C5385199D9EAD3488E6A4D5C52F896D652D08C19585C2A81
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import { openDefectCodeFindForm } from '../../../../common/defectCodeFindForm/defectCodeFindForm.controller';

class ncTypeSetupDefectCodeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupDefectCodeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('ncTypeSetupDefectCodeRelation', dataService, nctypesetupdomain, ncTypeSetupDefectCodeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupDefectCodeRelationService = ncTypeSetupDefectCodeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        this.ncTypeDefectCodeRelationListGridContainer = this.enums.DEFECT_CODE_NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeDefectCodeRelationListGenericName = this.enums.DEFECT_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncTypeDefectCodeRelationList = [];
        this.ncTypeDefectCodeRelationListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.gridDataKey = {};

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.ncTypeDefectCodeRelationListGridConfig = self.approvalGetGridConfig( self );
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

        this.getDefectCodeList().then(() =>{
            this.getNcTypeToDefectCodeTypeListData();
        });

        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.ncTypeDefectCodeRelationListGridConfig = this.defectCodeToNcTypeGetGridConfig( this );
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

    getNcTypeToDefectCodeTypeListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "typeCode":     this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupDefectCodeRelationService.getNcTypeToDefectCodeList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#defectWarningMess").modal("show");
                } else {
                    this.ncTypeDefectCodeRelationList = data.ncTypeToDefectCodeList ? data.ncTypeToDefectCodeList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.ncTypeDefectCodeRelationList);
                }
            });
        }
    }

    defectCodeToNcTypeGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDefectCodeToNcTypeListColumn( this.vari[0]);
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
            var dataGrid = getGridInstance( self.ncTypeDefectCodeRelationListGridContainer );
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
                if ( col.dataField === 'defectCode' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.defectCodeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'defectCode',
                        "displayExpr": 'defectCode'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'defectCode' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 3;
                self.columnValueChanged(e, "defectCode");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.ncTypeDefectCodeRelationList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.ncTypeDefectCodeRelationList.indexOf(e.data);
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
                    self.selectedRelationIndex = self.ncTypeDefectCodeRelationList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.ncTypeDefectCodeRelationList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.defectCode ) {
                e.newData.defectCode = e.newData.defectCode ? e.newData.defectCode.toUpperCase() : null;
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
        gridConfig.stateStoring = initGridStateStoring( self, self.ncTypeDefectCodeRelationListGridContainer, self.ncTypeDefectCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncTypeDefectCodeRelationListGridContainer, self.ncTypeDefectCodeRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getDefectCodeToNcTypeListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'defectCode',
                "allowEditing": true,
                "caption":      lang.DEFECT_CODE,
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
        this.ncTypeDefectCodeRelationList = angular.copy(this.orignalGridData);
        getGridInstance(this.ncTypeDefectCodeRelationListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "ncTypeCcCdRelPk":  0,
            "ncType":           this.domain.ncType.typeCode,
            "defectCode":       "",
            "origBusinessUnit": "",
            "businessUnit":     this.domain.ncType.businessUnit,
            "isNew":            "T",
            "isEdited":         "F",
            "isDelete":         "F"
        };
        this.ncTypeDefectCodeRelationList.push(row);
        this.selectedRelationIndex = this.ncTypeDefectCodeRelationList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.ncTypeDefectCodeRelationListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    saveData (ncTypeDefectCodeRelationList) {
        let error = false;
        for (let i = 0;i < ncTypeDefectCodeRelationList.length;i++) {
            if (!this.ncTypeDefectCodeRelationList[i].defectCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_DEFECT_CODE;
                angular.element( "#defectWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < ncTypeDefectCodeRelationList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && ncTypeDefectCodeRelationList[i].isEdited == "T" && !error;j++) {
                    if ( this.orignalGridData[j].defectCode == ncTypeDefectCodeRelationList[i].defectCode) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST;
                        angular.element( "#defectWarningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "ncTypeToDefectCodeRelationList": ncTypeDefectCodeRelationList,
                "businessUnit":                   this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupDefectCodeRelationService.createUpdateDeleteNcTypeToDefectCodeList( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST;
                    } else if ( data.message == "INVALID_DEFECT_CODE" ) {
                        this.warningMessage = this.vari[0].INVALID_DEFECT_CODE;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#defectWarningMess" ).modal( "show" );
                } else {
                    this.getNcTypeToDefectCodeTypeListData();
                    getGridInstance( this.ncTypeDefectCodeRelationListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.ncTypeDefectCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.ncTypeDefectCodeRelationListGridContainer, row );
                gridDeleteRow( self.ncTypeDefectCodeRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let ncTypeToDefectCodeArray = [];
            row.isDelete = "T";
            ncTypeToDefectCodeArray.push(row);
            let params = {
                "ncTypeToDefectCodeRelationList": ncTypeToDefectCodeArray,
                "businessUnit":                   this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupDefectCodeRelationService.createUpdateDeleteNcTypeToDefectCodeList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#defectWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.ncTypeDefectCodeRelationListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openMultiSelectDefectCodeFindForm() {
        angular.element("#defectCodeFindForm").modal("show");
        let findFormParams = {};
        findFormParams.moduleType = "NC";
        openDefectCodeFindForm(this, findFormParams, true);
    }

    defectCodeFindFormGridClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.length > 0) {
            for (let i = 0;i < selectedRowData.length;i++) {
                let row = {
                    "ncTypDefCdRelPk":  0,
                    "ncType":           this.domain.ncType.typeCode,
                    "defectCode":       selectedRowData[i].defectCode,
                    "origBusinessUnit": selectedRowData[i].businessUnit,
                    "businessUnit":     this.domain.ncType.businessUnit,
                    "isNew":            "T",
                    "isEdited":         "F",
                    "isDelete":         "F"
                };
                this.ncTypeDefectCodeRelationList.push(row);
            }
            this.selectedRelationIndex = this.ncTypeDefectCodeRelationList.length - 1;
            this.newRecIndex = this.selectedRelationIndex;
            let dataGrid = getGridInstance(this.ncTypeDefectCodeRelationListGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid();
            this.saveData(this.ncTypeDefectCodeRelationList);
        }
    }

    getDefectCodeList() {
        var deferred = this.$q.defer();
        if (this.domain.defectCodeList && this.domain.defectCodeList.length == 0) {
            let params = {
                "defectCode":   "",
                "defLongDesc":  "",
                "appliesToNc":  'T',
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.getDefectCodesList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#defectWarningMess').modal('show');
                } else {
                    this.domain.defectCodeList = data.data.gDefectCodes ? data.data.gDefectCodes : [];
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
                    angular.element( '#defectWarningMess' ).modal( 'show' );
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

export default ncTypeSetupDefectCodeRelationController;