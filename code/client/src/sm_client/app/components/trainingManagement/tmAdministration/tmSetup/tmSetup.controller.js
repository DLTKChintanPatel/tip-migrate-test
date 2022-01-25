// LINT_TAG 26C7807811E311527EB07415CECC68DDF474F421CB222A5B28F31D0240941D99
'use strict';
import $log from 'hlog';
import TrainingManagementController from '../../trainingManagement.controller';
import lodash from 'lodash';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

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
        this.domain.allAttachmentBarSettings = [];
        this.validateUnAuthorizedAccess("TMfrmTMSetup577");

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
        this.domain.originalSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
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
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.resetFlags();
            if (this.domain.originalGridData.length > 0) {
                this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
                this.tmParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
            } else {
                this.domain.currentSelectedRecord = {};
            }
        });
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
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1 && this.domain.currentRecordIndex < this.domain.mappedGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.mappedGridData && this.domain.mappedGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.mappedGridData.length - 1;
            this.setRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.mappedGridData && !this.domain.dataChanged && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.mappedGridData && !this.domain.dataChanged && this.domain.currentRecordIndex < ( this.domain.mappedGridData.length - 1 ) ) ? true : false;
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
            if (this.$state.current.name == 'app.trainingmanagement.tmsetup.tmsetuplist') {
                this.navToValidationTab();
            }
        } else {
            //requery double check no previous records -- Only if they made bu before tm setup was added to bu create
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getTmParametersList( params )
                .then( data => {
                    $log.info( 'getTmParametersList: ', data );
                    if ( data.data.message ) {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else if (data.data.setupList == null || data.data.setupList.length == 0 ) {
                        this.domain.originalGridData = [];
                        this.createNewRecord();
                    }
                } );
        }
    }

    createNewRecord() {
        this.domain.currentSelectedRecord = {
            "tmsetupSn":              0,
            "businessUnit":           this.userData.businessUnit,
            "requireTestScore":       "N",
            "requireDateTested":      "N",
            "requireTestResult":      "N",
            "escSentTo":              "B",
            "attachmentGrp":          0,
            "deptValidate":           "O",
            "workCenterValidate":     "O",
            "jobCodeValidate":        "O",
            "locationValidate":       "O",
            "supervisorValidate":     "O",
            "personnelTypeValidate":  "O",
            "personnelClassValidate": "O",
            "trainingTypeValidate":   "O",
            "workShiftValidate":      "O",
            "trainingMethodValidate": "O",
            "roomSetupValidate":      "O",
            "surveyFreqValidate":     "O",
            "absenceNotificationTo":  "B",
            "skillClassValidate":     "O",
        };
        this.dataChanged();
        this.navToValidationTab();
    }

    saveWarningPrompt() {
        if (this.domain.currentSelectedRecord) {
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
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedRecord) {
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
                            if (this.domain.originalGridData.length > 0) {
                                this.domain.currentSelectedRecord = angular.copy(this.domain.originalSelectedRecord);
                                this.domain.currentSelectedRecord.isActive = "F";
                                this.domain.originalGridData[0] = angular.copy(this.domain.currentSelectedRecord);
                                data.data.tmSetupRecord.isActive = "T";
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = {};
                                this.domain.currentSelectedRecord = data.data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                                this.domain.originalGridData.splice(0, 0, this.domain.currentSelectedRecord);
                            } else {
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = {};
                                this.domain.currentSelectedRecord = data.data.tmSetupRecord;
                                this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
                                this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                                this.domain.originalSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
                            }
                            this.$state.go( this.$state.current.name, {},  { "reload": this.$state.current.name } );
                        }
                    }
                });
            }
        });
    }

    navToValidationTab() {
        this.$state.go('app.trainingmanagement.tmsetup.tmsetupvalidation');
    }

    detailedRevisionDate() {
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.revisionDateString = this.dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
    }

    validateNumberLen(field) {
        if (field == 'Escalation' && lodash.get(this, "domain.currentSelectedRecord.escOverdue", null)) {
            if (this.domain.currentSelectedRecord.escOverdue > 99999) {
                this.domain.currentSelectedRecord.escOverdue = 99999;
            } else if (this.domain.currentSelectedRecord.escOverdue < -99999) {
                this.domain.currentSelectedRecord.escOverdue = -99999;
            }
        }
        this.dataChanged();
    }
}

export default TmSetupController;
