// LINT_TAG A69DF2BFB942AEF8B0E8A3B0974E44FE11C46DFFE120B6FC3DDA7C578F75DCBC
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openDefectCodeFindForm } from '../../../common/defectCodeFindForm/defectCodeFindForm.controller';

class OperationCodeDefectController extends OperationCodeController {
    constructor ( operationCodeDefectRelationService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService  ) {
        super( 'operationCodeDefectRelation', dataService, operationcodedomain, operationCodeDefectRelationService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location );
        super.activate();
        this.operationCodeDefectRelationService = operationCodeDefectRelationService;
        this.domain = operationcodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.operationCodeDefectRelationListGridContainer = this.enums.OPERATION_CODE_DEFECT_RELATION_LIST_GRID_CONTAINER;
        this.operationCodeDefectRelationListGenericName = this.enums.OPERATION_CODE_DEFECT_RELATION_LIST_GENERIC_NAME;
        this.operationCodeDefectRelationListData = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.saveDataDisable = true;
        this.isDataModified = false;
        this.domain.createNewDisable = false;
        this.initializeVariables();
        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self_.initializeVariables();
            self_.loadDefectRelationList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
    }

    loadData () {
        this.loadDefectRelationList();
        this.operationCodeDefectRelationListGridConfig = this.defectRelationSetGridConfig( this );
    }

    initializeVariables() {
        if ( this.domain.currentSelectedOperationRecord.rstatus == "I" || this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)) {
            this.domain.deleteDisable = true;
            if ( !this.domain.accessType ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            } else if ( this.domain.accessType == "V" ) {
                this.domain.createNewDisable = true;
            }
        } else {
            this.domain.deleteDisable = false;
            this.domain.createNewDisable = false;
        }
    }

    clickAdd () {
        $log.info( "clickAdd" );
        this.openDefectFindForm();
        //TODO: complete add with create/update function
    }
    openDefectFindForm () {
        $log.info( 'OPEN_DEFECT_POPUP' );
        angular.element( '#defectCodeQuery' ).modal( 'show' );
        let findFormParams = {};
        findFormParams.moduleType = "SN";
        openDefectCodeFindForm( this, findFormParams );
    }
    clickDelete () {
        $log.info( "clickDelete" );
        //TODO: complete delete with create/update function
    }
    clickCancel () {
        //simply refreshes the page, should remove temporary rows.
        this.loadData();
    }

    defectRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.operationCodeDefectRelationService.getDefectRelationGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance( this.operationCodeDefectRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.operationCodeDefectRelationListGridContainer, self.operationCodeDefectRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.operationCodeDefectRelationListGridContainer, self.operationCodeDefectRelationListGenericName, self.operationCodeDefectRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadDefectRelationList () {
        this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();
        if ( !this.domain.currentSelectedOperationRecord || this.domain.currentSelectedOperationRecord.rstatus == "I" || this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
                "planNumber":    this.domain.currentSelectedOperationRecord.planNumber,
                "planRevision":  this.domain.currentSelectedOperationRecord.planRevision,
            };
            this.operationCodeDefectRelationService.getOperationDefectRelationList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeDefectRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.defectRelationList ) {
                        this.operationCodeDefectRelationListData = data.defectRelationList;
                    } else {
                        this.operationCodeDefectRelationListData = [];
                    }
                    this.originalDefectRelationData = angular.copy( this.operationCodeDefectRelationListData );
                }
            } );
        }
    }

    openDefectCodeFindForm () {
        openDefectCodeFindForm( this, "" );
    }

    defectCodeFindFormGridClickOK ( selectedRows ) {
        angular.element( "#defectCodeFindForm" ).modal( "hide" );
        //valid
        if ( selectedRows ) {
            self = this;
            let isDefectExist = false;
            let duplicateDefect = "";
            parentLoop: for ( let j = 0;j < selectedRows.length;j++ ) {
                for ( let i = 0;i < this.operationCodeDefectRelationListData.length; i++ ) {
                    if ( selectedRows[j].defectCode == this.operationCodeDefectRelationListData[i].gOperationDefect.defectCode ) {
                        isDefectExist = true;
                        duplicateDefect = selectedRows[j].defectCode;
                        break parentLoop;
                    }
                }
            }

            if ( isDefectExist ) {
                this.warningMessage = "A duplicate Defect Code (" + duplicateDefect + ") already exists in the database. Please re-enter.";
                angular.element( "#operationCodeDefectRelationWarningModal" ).modal( "show" );
            } else {
                //save grid data
                for ( let i = 0;i < selectedRows.length;i++ ) {
                    let opCodeToDefectRel = {
                        "defectCode":             selectedRows[i].defectCode,
                        "operationCode":          this.domain.currentSelectedOperationRecord.operationCode,
                        "businessUnit":           this.userData.businessUnit,
                        "GOperationToSnDefectPk": 0,
                        "origBusinessUnit":       selectedRows[i].businessUnit
                    };
                    let desc = selectedRows[i].defLongDesc;
                    let element = {
                        "gOperationDefect": opCodeToDefectRel,
                        "defectCodeDesc":   desc
                    };
                    this.operationCodeDefectRelationListData.push( element );
                }
                this.isDataModified = true;
                this.domain.saveDataDisable = false;
            }
        }
    }

    saveData () {
        if ( this.isDataModified ) {
            this.domain.currentSelectedOperationRecord.operationCode = this.domain.currentSelectedOperationRecord.operationCode.toUpperCase();
            let params = {
                "isOperationCodeDetailUpdated":   false,
                "isOpCodeToSkillLevelRelUpdated": false,
                "isOpCodeToDefectCodeRelUpdated": true,
                "operationRecord":                this.domain.currentSelectedOperationRecord,
                "opeartionCodeToSkillLevelList":  [],
                "operationCodeToDefectCodeList":  this.operationCodeDefectRelationListData
            };
            this.operationCodeDefectRelationService.saveOrUpdateOperationCodeData( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeDefectRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opDefectRelationList ) {
                        this.operationCodeDefectRelationListData = data.opDefectRelationList;
                    } else {
                        this.operationCodeDefectRelationListData = [];
                    }
                    this.originalDefectRelationData = angular.copy( this.operationCodeDefectRelationListData );
                    this.isDataModified = false;
                    this.domain.saveDataDisable = true;
                }
            } );
        }
    }

    deleteDefectCode () {
        let dataGrid = getGridInstance( this.operationCodeDefectRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            if ( rowKeys && rowKeys.length > 0 ) {
                this.isDataModified = true;
                this.domain.saveDataDisable = false;
            }
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.operationCodeDefectRelationListGridContainer, row );
                gridDeleteRow( self.operationCodeDefectRelationListGridContainer, rIndex );
            } );
        }
    }

    cancelData () {
        this.operationCodeDefectRelationListData = this.originalDefectRelationData;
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
                    angular.element( '#operationCodeDefectRelationWarningModal' ).modal( 'show' );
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
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default OperationCodeDefectController;
