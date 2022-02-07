// LINT_TAG CD82DA2C4DC87BD74BE974200C279F698896BB065CA7D9C4B46752824E1576AD
'use strict';
import $log from 'hlog';
import TrainingManagementController from '../../../trainingManagement.controller';

class TmSurveyFollowUpFreqController extends TrainingManagementController {
    constructor(tmsurveyfollowupfreqservice, dataService, $state, tmsurveyfollowupfreqdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('tmSurveyFollowUpFreq', dataService, tmsurveyfollowupfreqdomain, tmsurveyfollowupfreqservice, $state, $stateParams, $q, $scope);
        this.domain = tmsurveyfollowupfreqdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmSurveyFollowUpFreqService = tmsurveyfollowupfreqservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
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

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        record = angular.copy(record);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                this.domain.newRecord,
            "surveyFollowUpRecord": record,
            "businessUnit":         this.userData.businessUnit
        };

        this.dataService.saveUpdateTmSurveyFollowUpFreq( params )
            .then( data => {
                $log.info( 'saveUpdateTmSurveyFollowUpFreq: ', data );
                if ( data.data.message ) {
                    let message = this.getVariMessage(data.data.message);
                    if ( data.data.message.includes("DUPLICATE") ) {
                        message = message.replace("%1%", this.vari[0].SURVEY_FOLLOWUP_FREQUENCY);
                    }
                    this.segmentScope.$emit("SET_WARNING_MESS", message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data.data.surveyFollowUpRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.surveyFollowUpRecord );
                        this.domain.currentGridResults.push(data.data.surveyFollowUpRecord);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.data.surveyFollowUpRecord;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.surveyFollowUpRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let record = angular.copy(this.domain.currentSelectedRecord);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                false,
            "surveyFollowUpRecord": record,
            "businessUnit":         this.userData.businessUnit
        };
        params.surveyFollowUpRecord.RStatus = "I";

        this.dataService.saveUpdateTmSurveyFollowUpFreq( params )
            .then( data => {
                $log.info( 'saveUpdateTmSurveyFollowUpFreq: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SURVEY_FOLLOWUP_FREQUENCY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let record = angular.copy(this.domain.currentSelectedRecord);
                    record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
                    let params = {
                        "isNew":                false,
                        "surveyFollowUpRecord": record,
                        "businessUnit":         this.userData.businessUnit,
                        "isReactivating":       true
                    };
                    params.surveyFollowUpRecord.RStatus = "A";

                    this.dataService.saveUpdateTmSurveyFollowUpFreq( params )
                        .then( data => {
                            $log.info( 'saveUpdateTmSurveyFollowUpFreq: ', data );
                            if ( data.data.message ) {
                                let message = this.getVariMessage(data.data.message);
                                if ( data.data.message.includes("DUPLICATE") ) {
                                    message = message.replace("%1%", this.vari[0].SURVEY_FOLLOWUP_FREQUENCY);
                                }
                                this.segmentScope.$emit("SET_WARNING_MESS", message);
                                angular.element('#warningMess').modal('show');
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                                if (index != -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    }
                                    this.domain.saveCancel();
                                    this.segmentScope.$broadcast('DELETE_DATA');
                                } else {
                                    this.domain.currentSelectedRecord = null;
                                    this.domain.saveCancel();
                                    this.navToQueryTab();
                                }
                            }
                        } );
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqlist');
    }

    navToQueryTab() {
        this.$state.go('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery');
    }

    navToFormViewTab() {
        this.$state.go('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqformview');
    }
}

export default TmSurveyFollowUpFreqController;
