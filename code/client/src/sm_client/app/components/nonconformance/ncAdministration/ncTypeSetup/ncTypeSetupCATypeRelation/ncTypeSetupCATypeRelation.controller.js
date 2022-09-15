// LINT_TAG 75BAEDE8F7A39AB043A4C70B95CE27AA2237709B0A919852D656E5FC65AE110C
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
//import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class ncTypeSetupCATypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupCATypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupCATypeRelation', dataService, nctypesetupdomain, ncTypeSetupCATypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCATypeRelationService = ncTypeSetupCATypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.ncTypeSetupCaTypeRelationGridContainer = 'ncTypeSetupCaTypeRelationGridContainer';
        this.ncTypeSetupCaTypeRelationGenericName = 'ncTypeSetupCaTypeRelationGenericName';
        this.ncTypeSetupCaTypeRelationGridConfig = this.getNcTypeSetupCaTypeRelationGridConfigs();
        this.ncTypeSetupCaTypeRelationGridData = [];
        this.isEdited = false;
        this.selectedRow = null;
        this.selectedRowIndex = null;

        this.getRelationList();

        var self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.ncTypeSetupCaTypeRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.ncTypeSetupCaTypeRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.ncTypeSetupCaTypeRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on('$stateChangeStart', function (event) {
            if (self.isEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#caTypeRelWarningMess').modal('show');
            }
        });
    }

    manageScreenAccess() {
        this.gridCanEdit = true;
        if ( this.isNcTypeModuleViewOnly()) {
            this.gridCanEdit = false;
        }
    }

    getNcTypeSetupCaTypeRelationGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupCATypeRelationService.getNcTypeSetupCaTypeRelationGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            if (self.ncTypeSetupCaTypeRelationGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && self.selectedRow == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.selectedRowIndex = 0;
                    self.selectedRow = (self.ncTypeSetupCaTypeRelationGridData && self.ncTypeSetupCaTypeRelationGridData.length > 0) ? self.ncTypeSetupCaTypeRelationGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.selectedRowIndex);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( e.selectedRowsData.length > 0 ) {
                self.selectedRowIndex = self.ncTypeSetupCaTypeRelationGridData.indexOf( e.selectedRowsData[0] );
                self.selectedRow = self.ncTypeSetupCaTypeRelationGridData[self.selectedRowIndex];
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }
            self.selectedRowIndex = e.row.rowIndex;
            self.selectedRow = self.ncTypeSetupCaTypeRelationGridData[self.selectedRowIndex];
            e.component.selectRowsByIndexes( this.selectedRowIndex );

            if ( e.dataField == "type" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.type = args.value;
                    self.isEdited = true;
                    self.updateDesc(e.row.data);
                };
            }
        };

        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'type') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.caTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'type',
                        "displayExpr": 'type'
                    };
                }
            } );
        };

        return gridConfig;
    }

    updateDesc(row) {
        for (var i = 0; i < this.caTypeList.length ; i++) {
            if (row.type == this.caTypeList[i].type) {
                row.typeDesc = this.caTypeList[i].typeDesc;
                row.businessUnit = this.userData.businessUnit;
                row.origBusinessUnit = this.caTypeList[i].businessUnit;
                break;
            } else {
                row.typeDesc = "";
            }
        }
    }

    getRelationList() {
        let params = {
            "ncType":       this.domain.originalNcType.typeCode,
            "businessUnit": this.userData.businessUnit,
        };
        this.ncTypeSetupCATypeRelationService.getNcTypeCaRelation(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    self.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#caTypeRelWarningMess').modal('show');
                } else {
                    this.originalRelationData = data.caRelation;
                    this.ncTypeSetupCaTypeRelationGridData = angular.copy(this.originalRelationData);
                    if (data.caRelation.length > 0) {
                        this.selectedRow = data.caRelation[0];
                        this.selectedRowIndex = 0;
                    }
                    this.caTypeList = data.caTypeList;
                }
            } );
    }

    newRelation() {
        this.isEdited = true;
        let row = {
            "type":         "",
            "typeDesc":     "",
            "businessUnit": ""
        };
        this.ncTypeSetupCaTypeRelationGridData.push(row);
        this.selectedRow = row;
        this.selectedRowIndex = this.ncTypeSetupCaTypeRelationGridData.length - 1;
        this.updateGridRow();
    }

    deleteRelation() {
        this.ncTypeSetupCaTypeRelationGridData.splice(this.selectedRowIndex, 1);
        if (this.ncTypeSetupCaTypeRelationGridData.length > 0) {
            if (this.selectedRowIndex == 0) {
                this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[this.selectedRowIndex];
            } else {
                this.selectedRowIndex--;
                this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[this.selectedRowIndex];
            }
            this.updateGridRow();
        } else {
            this.selectedRow = null;
            this.selectedRowIndex = null;
        }
        this.isEdited = true;
    }

    saveRelation() {
        if (this.ncTypeSetupCaTypeRelationGridData) {
            let params = {
                "caTypeRelation": this.ncTypeSetupCaTypeRelationGridData,
                "ncType":         this.domain.originalNcType.typeCode,
                "businessUnit":   this.userData.businessUnit,
            };
            this.ncTypeSetupCATypeRelationService.updateNcTypeCaRelation(params)
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == 'DUPLICATE_NC_RELATION_EXISTS') {
                            this.scope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_NC_RELATION_EXISTS);
                            angular.element('#caTypeRelWarningMess').modal('show');
                        } else {
                            this.scope.$emit("SET_WARNING_MESS", data.message);
                            angular.element('#caTypeRelWarningMess').modal('show');
                        }
                    } else {
                        this.originalRelationData = data.caRelation;
                        this.ncTypeSetupCaTypeRelationGridData = angular.copy(this.originalRelationData);
                        this.isEdited = false;
                    }
                } );
        }
    }

    cancelRelation() {
        this.ncTypeSetupCaTypeRelationGridData = angular.copy(this.originalRelationData);
        if (this.ncTypeSetupCaTypeRelationGridData.length > 0) {
            this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[0];
            this.selectedRowIndex = 0;
            this.updateGridRow();
        }
        this.isEdited = false;
    }

    updateGridRow() {
        //let dataGrid = getGridInstance( this.ncTypeSetupCaTypeRelationGridContainer );
        //dataGrid.selectRowsByIndexes( this.selectedRowIndex );
        this.ncTypeSetupCaTypeRelationGridConfig = this.getNcTypeSetupCaTypeRelationGridConfigs();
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
                    angular.element( '#caTypeRelWarningMess' ).modal( 'show' );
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

export default ncTypeSetupCATypeRelationController;
