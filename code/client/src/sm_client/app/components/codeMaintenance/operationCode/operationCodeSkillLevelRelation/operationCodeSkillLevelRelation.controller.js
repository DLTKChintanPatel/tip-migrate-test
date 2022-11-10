// LINT_TAG BDFFAFC3FDAA61BAC921A01F3C8D9FA3388047E764C7D2412614131A7A7E5B20
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { openInspectionSkillLevelFindForm } from '../../../common/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
//import SkillLevelFindFormController from '../../../common/skillLevelFindForm/skillLevelFindForm.controller'

class OperationCodeSkillLevelController extends OperationCodeController {
    constructor ( operationCodeSkillLevelRelationService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService ) {
        super( 'operationCodeSkillLevelRelation', dataService, operationcodedomain, operationCodeSkillLevelRelationService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location );
        super.activate();
        this.operationCodeSkillLevelRelationService = operationCodeSkillLevelRelationService;
        this.domain = operationcodedomain;
        this.warningMessage = "";
        this.qyeryButton = false;
        this.domain.firstLoad = false;
        this.isDataModified = false;
        this.operationCodeSkillLevelRelationListGridContainer = this.enums.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GRID_CONTAINER;
        this.operationCodeSkillLevelRelationListGenericName = this.enums.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GENERIC_NAME;
        this.operationCodeSkillRelationListData = [];
        this.domain.saveDataDisable = true;
        this.currentBuData = {};
        this.deleteDisbaleForSkillLevelBu = true;
        this.domain.createNewDisable = false;
        //this.gridConfig = this.getGridConfig();
        this.initializeVariables();
        this.getParentOrChildBuAndLoadData(this.userData.businessUnit);
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self_.initializeVariables();
            self_.loadSkillLevelRelationList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
    }

    loadData () {
        this.loadSkillLevelRelationList();
        this.operationCodeSkillLevelRelationListGridConfig = this.skillRelationSetGridConfig( this );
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
        this.openSkillLevelForm();
    }
    clickDelete () {
        $log.info( "clickDelete" );
        //TODO: complete delete with create/update function
    }
    clickCancel () {
        this.loadData();
    }
    skillLevelFindFormGridClickOK ( data ) {
        $log.info( 'queryhit: ', data );
        //TODO: take data from find form query and use create/update function
    }
    openSkillLevelForm () {
        angular.element( '#skillLevelQuery' ).modal( 'show' );
        openSkillLevelFindForm( this, 'SN' );
    }
    skillRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.operationCodeSkillLevelRelationService.getSkillRelationGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance( this.operationCodeSkillLevelRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if (e.selectedRowsData[0].gOperationToSkill.businessUnit == this.userData.businessUnit) {
                this.deleteDisbaleForSkillLevelBu = false;
            } else {
                this.deleteDisbaleForSkillLevelBu = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.operationCodeSkillLevelRelationListGridContainer, self.operationCodeSkillLevelRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.operationCodeSkillLevelRelationListGridContainer, self.operationCodeSkillLevelRelationListGenericName, self.operationCodeSkillLevelRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }
    getParentOrChildBuAndLoadData (businessUnit) {
        let params = {
            "businessUnit": businessUnit
        };
        this.operationCodeSkillLevelRelationService.getParentAndChildBuList(params).then( data =>{
            this.currentBuData = data;
            this.loadData();
        });
    }

    disabledButton() {
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        if ( !this.domain.accessType ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }
    }
    deleteDisable() {
        return this.screenIsViewOnly || this.deleteDisbaleForSkillLevelBu
            || (!this.operationCodeSkillRelationListData || this.operationCodeSkillRelationListData.length == 0);
    }
    loadSkillLevelRelationList () {
        this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();
        if ( !this.domain.currentSelectedOperationRecord || this.domain.currentSelectedOperationRecord.rstatus == "I" || !this.domain.accessType || this.domain.accessType == "V" || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly = true;
            this.disabledButton();
        } else if ( this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit) {
            if (this.currentBuData.parentChildBuList.indexOf( this.domain.currentSelectedOperationRecord.businessUnit ) == -1) {
                this.screenIsViewOnly = true;
            } else if (this.currentBuData.parentBu) {
                this.screenIsViewOnly = true;
            }
            this.disabledButton();
        }
        if ( this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
                "planNumber":    this.domain.currentSelectedOperationRecord.planNumber,
                "planRevision":  this.domain.currentSelectedOperationRecord.planRevision,
            };
            this.operationCodeSkillLevelRelationService.getOperationSkillRelationList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opSkillRelationList ) {
                        this.operationCodeSkillRelationListData = data.opSkillRelationList;
                    } else {
                        this.operationCodeSkillRelationListData = [];
                    }
                    this.originalSkillRelationData = angular.copy( this.operationCodeSkillRelationListData );
                }
            } );
        }
    }

    openInspSkillLevelFindForm () {
        openInspectionSkillLevelFindForm( this, "" );
    }

    inspSkillLevelFindFormGridClickOK ( selectedRows ) {
        angular.element( "#inspSkillLevelQuery" ).modal( "hide" );
        //valid
        if ( selectedRows ) {
            self = this;
            let isSkillLevelExist = false;
            let duplicateSkill = "";
            parentLoop: for ( let j = 0;j < selectedRows.length;j++ ) {
                for ( let i = 0;i < this.operationCodeSkillRelationListData.length; i++ ) {
                    if ( selectedRows[j].skillLevel == this.operationCodeSkillRelationListData[i].gOperationToSkill.skillLevel
                        && selectedRows[j].businessUnit == this.operationCodeSkillRelationListData[i].gOperationToSkill.businessUnit) {
                        isSkillLevelExist = true;
                        duplicateSkill = selectedRows[j].skillLevel;
                        break parentLoop;
                    }
                }
            }

            if ( isSkillLevelExist ) {
                this.warningMessage = "A duplicate Skill Level (" + duplicateSkill + ") already exists in the database. Please re-enter.";
                angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
            } else {
                //save grid data
                for ( let i = 0;i < selectedRows.length;i++ ) {
                    let opCodeToSkillRel = {
                        "skillLevel":          selectedRows[i].skillLevel,
                        "operationCode":       this.domain.currentSelectedOperationRecord.operationCode,
                        "businessUnit":        this.userData.businessUnit,
                        "origBusinessUnit":    selectedRows[i].businessUnit,
                        "GOperationToSkillPk": 0
                    };
                    let desc = selectedRows[i].skillDesc;
                    let element = {
                        "gOperationToSkill": opCodeToSkillRel,
                        "skillDesc":         desc
                    };
                    this.operationCodeSkillRelationListData.push( element );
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
                "isOpCodeToSkillLevelRelUpdated": true,
                "isOpCodeToDefectCodeRelUpdated": false,
                "operationRecord":                this.domain.currentSelectedOperationRecord,
                "opeartionCodeToSkillLevelList":  this.operationCodeSkillRelationListData,
                "operationCodeToDefectCodeList":  []
            };
            this.operationCodeSkillLevelRelationService.saveOrUpdateOperationCodeData( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opSkillRelationList ) {
                        this.operationCodeSkillRelationListData = data.opSkillRelationList;
                    } else {
                        this.operationCodeSkillRelationListData = [];
                    }
                    this.originalSkillRelationData = angular.copy( this.operationCodeSkillRelationListData );
                    this.isDataModified = false;
                    this.domain.saveDataDisable = true;
                }
            } );
        }
    }

    deleteSkillLevel () {
        let dataGrid = getGridInstance( this.operationCodeSkillLevelRelationListGridContainer );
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
                let rIndex = gridGetRowIndexByKey( self.operationCodeSkillLevelRelationListGridContainer, row );
                gridDeleteRow( self.operationCodeSkillLevelRelationListGridContainer, rIndex );
            } );
        }
    }

    cancelData () {
        this.operationCodeSkillRelationListData = this.originalSkillRelationData;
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
                    angular.element( '#operationCodeSkillRelationWarningModal' ).modal( 'show' );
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

export default OperationCodeSkillLevelController;
