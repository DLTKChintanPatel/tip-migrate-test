// LINT_TAG 73DC809464AD0163414B7D40888610B5CE414A8A3C13A69547EDAFE97C6D3FE6
'use strict';
import $log from 'hlog';
import TrainingManagementController from '../../trainingManagement.controller';

class TmSetupController extends TrainingManagementController {
    constructor(tmsetupservice, dataService, $state, tmsetupdomain, $stateParams, $q, $scope) {
        super('tmSetup', dataService, tmsetupdomain, tmsetupservice, $state, $stateParams, $q, $scope);
        this.domain = tmsetupdomain;
        this.Scope = $scope.vm;
        this.tmParamsScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmSetupService = tmsetupservice;
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#tmParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.resetFlags();
        this.tmParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        this.parentRecordChanged();
        this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.tmParamsScope.$broadcast('RECORD_EDITABLE');
    }

    cancelEdit() {
        this.resetFlags();
        this.domain.currentSelectedRecord = angular.copy(this.domain.originalRecord);
        this.tmParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.recordNotEditing = true;
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && !this.domain.dataChanged && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && !this.domain.dataChanged && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    createNewRevision() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tmsetupSn > 0) {
            if (this.domain.currentSelectedRecord.isActive == 'F') {
                this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_REVERT;
                angular.element("#tmParamsYesNoParentWarningModal").modal("show");
                this.softWarningMessageClickYes = this.dataChanged;
                this.softWarningMessageClickNo = null;
            } else {
                this.dataChanged();
            }
            this.navToValidationTab();
        }
    }

    saveWarningPrompt() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tmsetupSn > 0) {
            this.warningYesNoMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_TM_SETUP;
            angular.element("#tmParamsYesNoParentWarningModal").modal("show");
            this.softWarningMessageClickYes = this.saveDataToDb;
            this.softWarningMessageClickNo = null;
        } else {
            this.warningMessage = this.vari[0].PLEASER_SELECT_A_RECORD_BEFORE_SAVING;
            angular.element("#tmParamsParentWarningModal").modal("show");
        }
    }

    saveDataToDb() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tmsetupSn > 0) {
            this.domain.currentSelectedRecord.commentsText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.commentsText);
            let params = {
                "tmSetupRecord": this.domain.currentSelectedRecord,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit
            };
            this.dataService.updateTmSetup(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#tmParamsParentWarningModal").modal("show");
                } else {
                    if (data.data.tmSetupRecord) {
                        this.resetFlags();
                        this.domain.currentSelectedRecord = angular.copy(this.domain.originalRecord);
                        this.domain.currentSelectedRecord.isActive = "F";
                        this.domain.originalGridData[0] = angular.copy(this.domain.currentSelectedRecord);
                        data.data.tmSetupRecord.isActive = "T";
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.domain.currentSelectedRecord = data.data.tmSetupRecord;
                        this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                        this.domain.originalGridData.splice(0, 0, this.domain.currentSelectedRecord);
                        this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                    }
                }
            });
        }
    }

    navToValidationTab() {
        this.$state.go('app.trainingmanagement.tmsetup.tmsetupvalidation');
    }

    detailedRevisionDate() {
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
    }
}

export default TmSetupController;
