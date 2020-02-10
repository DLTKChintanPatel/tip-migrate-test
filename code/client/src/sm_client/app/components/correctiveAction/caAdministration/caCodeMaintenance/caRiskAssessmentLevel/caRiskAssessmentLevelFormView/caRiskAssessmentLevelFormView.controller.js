// LINT_TAG 54390F07909B2D9498FB21AC1C977CCB425A51A14637DCFD813FC18123D001D9
'use strict';
import $log from 'hlog';
import CARiskAssessmentLevelController from '../caRiskAssessmentLevel.controller';

class CARiskAssessmentLevelFormViewController extends CARiskAssessmentLevelController {
    constructor(caRiskAssessmentLevelFormViewService, dataService, $state, cariskassessmentleveldomain, $stateParams, $q, $scope, $location, $compile, $timeout, cariskassessmentlevelservice, messageDialogBoxService) {
        super('riskAssessmentLevelFormView', dataService, cariskassessmentleveldomain, caRiskAssessmentLevelFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.caRiskAssessmentLevelFormViewService = caRiskAssessmentLevelFormViewService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.caRiskAssessmentLevelService = cariskassessmentlevelservice;
        this.domain = cariskassessmentleveldomain;
        super.activate();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.$compile = $compile;
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (!self.segmentRecord.riskAssessmentLevel || self.segmentRecord.riskAssessmentLevel === '') {
                self.warningMessage = self.vari[0].PLEASE_ENTER_RISK_ASSESSMENT_LEVEL;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveFormData();
                console.log('save: ' + 'riskAssessmentLevelFormView');
            }
        });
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
    }

    setUserAccess() {
        if (this.domain.activeQuery) {
            this.screenIsViewOnly = false;
            if (this.segmentRecord && !this.isNotAnEmptyRecord(this.segmentRecord)) {
                this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = this.screenIsViewOnly ? true : false;
            } else {
                // empty record
                this.domain.deleteDisable = true;
                if (this.isNew) {
                    this.screenIsViewOnly = false;
                    this.domain.createNewDisable = true;
                } else {
                    this.screenIsViewOnly = true;
                    this.domain.createNewDisable = false;
                }
            }

            if (this.domain.viewOnly) {
                this.screenIsViewOnly = true;
            }
        } else {
            this.screenIsViewOnly = true;
            this.domain.createNewDisable = true;
            this.domain.delteeDisable = true;
            this.domain.saveDataDisable = true;
        }
    }

    saveRecord(record) {
        let idx = this.domain.caRiskAssessmentLevelGridData.findIndex( function(elem) {
            return (elem.riskAssessmentLevel == record.riskAssessmentLevel && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.isDeleted = false;
        return this.dataService.saveRiskAssessmentLevelData(params).then( data => {
            $log.info("saveRiskAssessmentLevelData:", data);
            if (data.data.message) {
                let warningMessage = this.getVariMessage(data.data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let updatedRecord = angular.copy(data.data);
                delete updatedRecord.message;
                delete updatedRecord.messageType;
                this.isNew = false;
                if (idx < 0) {
                    this.domain.caRiskAssessmentLevelGridData.push(updatedRecord);
                    this.domain.currentSelectedRecord = updatedRecord;
                    this.domain.currentRecordIndex = this.domain.caRiskAssessmentLevelGridData.length - 1;
                } else {
                    this.domain.currentSelectedRecord = updatedRecord;
                    this.domain.caRiskAssessmentLevelGridData.splice(idx, 1, updatedRecord);
                    this.domain.currentRecordIndex = idx;
                }
            }
        });
    }

    loadData () {
        $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew () {
        $log.info("initNew");
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.rstatus = "A";
        this.segmentRecord.displayOrder = 1;
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        if (this.segmentRecord.riskAssessmentLevel) {
            this.segmentRecord.dateRevised = this.dateToFrmtDateDetailedWithoutAmPm(this.segmentRecord.dateRevised);
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
            });
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.createNewDisable = true;
    }

    cancelChanges () {
        if (this.isNew) {
            this.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                doLogout = false;
                break;
        }
        return doLogout;
    }

    isNotAnEmptyRecord(record) {
        return ( !record.riskAssessmentLevel || !record.riskAssessmentDescription );
    }
}

export default CARiskAssessmentLevelFormViewController;
