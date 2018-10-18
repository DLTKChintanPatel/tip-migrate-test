// LINT_TAG 2BC50280352BBA7AC179A6E161A7C82BBB5CAD565EA2F70EFBE84AA31C0F725C
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../approvalGroup.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ApprovalGroupFormViewController extends ApprovalGroupController {
    constructor(approvalGroupFormViewService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        super('approvalGroupFormView', dataService, approvalgroupdomain, approvalGroupFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.approvalGroupFormViewService = approvalGroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.approvalGroupService = approvalgroupservice;
        this.domain = approvalgroupdomain;
        super.activate();
        this.loadData();
        this.setUserAccess();
        this.redirectToState = $stateParams.redirectToState;
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            // self.addCustomElement();
            console.log('save: ' + 'approvalGroupFormView');
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            // self.cancelChanges();
        } );
        $scope.$on( 'CREATE_RECORD', function ( event, arg ) {
            // self.initNew();
        } );
        $scope.$on( 'DELETE_RECORD', function ( event, arg ) {
            // self.deleteCustomElement();
        } );

    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if(this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
        } else {
            this.screenIsViewOnly = true;
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = this.screenIsViewOnly? true : false;
        this.domain.saveDataDisable = true;
    }
    
    loadData () {
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
    }

    initNew () {
        // this.segmentRecord = {};
        // this.segmentRecord.guiElementsPk = 0;
        // this.segmentRecord.radioGroupOptions = "";
        // this.segmentRecord.dropDownOptions = "";
        // this.segmentRecord.mruCapable = "F";
        // this.segmentRecord.appliesToOperation = "F";
        // this.segmentRecord.appliesToNc = "F";
        // this.segmentRecord.appliesToRi = "F";
        // this.screenIsViewOnly = false;
    }

    dataModified() {
        // this.domain.saveDataDisable = false;
    }

    cancelChanges () {
        // this.domain.saveDataDisable = true;
        // this.loadData();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningModal' ).modal( 'show' );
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
                this.addCustomElement();
                doLogout = false;
                break;
        }
        return doLogout;
    }
    
  
}

export default ApprovalGroupFormViewController;
