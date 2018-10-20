// LINT_TAG 97B2BE6F289B44C8A79A199BD82EDCF00E8EB102732FC9F7A0350C912B38C719
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class CommodityCodeLoginIdController extends CommodityCodeController {
    constructor(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice) {
        super(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope);
        super.activate();
        this.commodityCodeLoginIdRelationService = commodityCodeLoginIdRelationService;
        this.domain = commoditycodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.commodityCodeLoginIdRelationListGridContainer = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.commodityCodeLoginIdRelationListGenericName = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.commodityCodeLoginIdRelationListData = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.isDataModified = false;
        this.$compile = $compile;

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadLoginIdRelationList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessCommodityCodeFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.loadLoginIdRelationList();
        this.commodityCodeLoginIdRelationListGridConfig = this.loginIdRelationSetGridConfig( this );
    }
    clickAdd () {
        $log.info( "clickAdd" );
        this.openLoginIdFindForm();
        //TODO: complete add with create/update function
    }
    openLoginIdFindForm () {
        $log.info( 'OPEN_DEFECT_POPUP' );
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this, 'SN' );
    }
    clickDelete () {
        $log.info( "clickDelete" );
        //TODO: complete delete with create/update function
    }
    clickCancel () {
        //simply refreshes the page, should remove temporary rows.
        this.loadData();
    }
    loginIdFindFormGridClickOK ( data ) {
        $log.info( 'queryhit: ', data );
        //TODO: take data from find form query and use create/update function
    }
    loginIdRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.commodityCodeLoginIdRelationService.getLoginIdRelationGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if(col.dataField === 'loginId'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginId) {
                            container.append(`${options.data.loginId} `);
                        } else {
                            container.append(` `);
                        }
                        container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.scope));
                    };
                }
            } );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName, self.commodityCodeLoginIdRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadLoginIdRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.NCfrmGCommCode188.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params = {
                "commRefNum": this.domain.currentSelectedRecord.commRefNum,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
            };
            this.commodityCodeLoginIdRelationService.getOperationLoginIdRelationList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commodityCodeLoginIdRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.loginIdRelationList ) {
                        this.commodityCodeLoginIdRelationListData = data.loginIdRelationList;
                    } else {
                        this.commodityCodeLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = angular.copy( this.commodityCodeLoginIdRelationListData );
                }
            } );
        }
    }

    openLoginIdForm(row){
        this.loginIdRow = row;
        angular.element("#loginIdQuery").modal("show")
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRow && selectedRow[0].loginId){
            let grid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            let rows = grid.getVisibleRows();
            rows[this.loginIdRow].data.loginId = selectedRow[0].loginId;
        }
    }

    saveData () {
        if ( this.isDataModified ) {
            this.domain.currentSelectedOperationRecord.commodityCode = this.domain.currentSelectedOperationRecord.commodityCode.toUpperCase();
            let params = {
                "isCommodityCodeDetailUpdated":   false,
                "isOpCodeToSkillLevelRelUpdated": false,
                "isOpCodeToLoginIdRelUpdated": true,
                "operationRecord":                this.domain.currentSelectedOperationRecord,
                "opeartionCodeToSkillLevelList":  [],
                "commodityCodeToLoginIdList":  this.commodityCodeLoginIdRelationListData
            };
            this.commodityCodeLoginIdRelationService.saveOrUpdateCommodityCodeData( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commodityCodeLoginIdRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opLoginIdRelationList ) {
                        this.commodityCodeLoginIdRelationListData = data.opLoginIdRelationList;
                    } else {
                        this.commodityCodeLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = angular.copy( this.commodityCodeLoginIdRelationListData );
                    this.isDataModified = false;
                    this.domain.saveDataDisable = true;
                }
            } );
        }
    }

    deleteLoginId () {
        let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.commodityCode ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            if ( rowKeys && rowKeys.length > 0 ) {
                this.isDataModified = true;
                this.domain.saveDataDisable = false;
            }
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.commodityCodeLoginIdRelationListGridContainer, row );
                gridDeleteRow( self.commodityCodeLoginIdRelationListGridContainer, rIndex );
            } );
        }
    }

    cancelData () {
        this.commodityCodeLoginIdRelationListData = this.originalLoginIdRelationData;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                if ( this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#commodityCodeLoginIdRelationWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CommodityCodeLoginIdController;
