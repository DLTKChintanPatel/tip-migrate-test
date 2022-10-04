// LINT_TAG 4A72E1C435BFB7AA8404A41F6854AED8D66C9A2EE64123D8A2B824A8AB446D2E
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../approvalGroup.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../grid/grid.controller';
import approvalGroupFormViewService from "./approvalGroupFormView.svc";

class ApprovalGroupFormViewController extends ApprovalGroupController {
    constructor(approvalGroupFormViewService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        super('approvalGroupFormView', dataService, approvalgroupdomain, approvalGroupFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.approvalGroupFormViewService = approvalGroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.approvalGroupService = approvalgroupservice;
        this.domain = approvalgroupdomain;
        super.activate();

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.saveFormData();
            console.log('save: ' + 'approvalGroupFormView');
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
        } );
        $scope.$on( 'CREATE_RECORD', function ( event, arg ) {
            self.initNew();
        } );
        $scope.$on( 'DELETE_RECORD', function ( event, arg ) {
            // self.deleteCustomElement();
        } );

        if (this.redirectToState == 'new') {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
        this.checkIfAppGroupSupplierExists();
    }

    setUserAccess() {
        this.domain.screenIsViewOnly = false;
        if (this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.domain.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
        } else {
            // empty record
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = true;
            } else {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = false;
            }
        }
        if (this.domain.viewOnly) {
            this.domain.screenIsViewOnly = true;
        }
    }

    loadData () {
        $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.currentSelectedRecordBackup = angular.copy(this.domain.currentSelectedRecord);
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
        this.domain.recordEdited = false;
    }

    initNew () {
        $log.info("initNew");
        this.currentSelectedRecordBackup = angular.copy(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecord = {};
        this.segmentRecord = {};
        this.segmentRecord.approvalGroup = "";
        this.segmentRecord.groupName = "";
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.forceLoginidUse = "F";
        this.segmentRecord.sendReminderEmail = "F";
        this.segmentRecord.rstatus = "A";

        this.domain.isNew = true;
        this.setUserAccess();
        this.dataModified();
    }

    saveFormData() {
        if (!this.segmentRecord.approvalGroup || !isNaN(this.segmentRecord.approvalGroup)) {
            $log.info( "Approval Group name cannot be null, blank or numeric" );
            this.warningMessage = this.vari[0].INCORRECTLY_NAMED_APPR_GROUP;
            angular.element( '#warningModal' ).modal( 'show' );
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                if (this.domain.isNew) {
                    this.domain.isNew = false;
                    this.$state.go( 'app.approvalgroup.approvalgroupformview.amloginidrelation', {}, { "reload": 'app.approvalgroup.approvalgroupformview.amloginidrelation' } );
                }
                this.setUserAccess();
            });
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
    }

    cancelChanges () {
        this.domain.currentSelectedRecord = angular.copy(this.currentSelectedRecordBackup);
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
        if (this.domain.isNew) {
            this.domain.isNew = false;
            this.$state.go( 'app.approvalgroup.approvalgroupformview.amloginidrelation', {}, { "reload": 'app.approvalgroup.approvalgroupformview.amloginidrelation' } );
        }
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
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
    checkIfAppGroupSupplierExists() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.approvalGroup) {
            let params = {
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "businessUnit":  this.userData.businessUnit
            };

            return this.approvalGroupFormViewService.getApprovalGroupSupplierAccessList(params)
                .then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.approvalGroupSupplierAccessList.length > 0) {
                            this.domain.approvalGroupHasSupplier = true;
                            this.segmentRecord.forceLoginidUse = false;
                        } else {
                            this.domain.approvalGroupHasSupplier = false;
                        }
                    }
                });
        }
    }
}

export default ApprovalGroupFormViewController;
