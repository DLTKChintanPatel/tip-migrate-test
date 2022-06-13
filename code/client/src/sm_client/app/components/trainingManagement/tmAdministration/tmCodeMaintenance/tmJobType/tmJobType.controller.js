// LINT_TAG EC78D032D38048E1A7F0A6C6822AB04912EF2C1D5F2555E8408C4B4F65617855
'use strict';
import $log from 'hlog';
import TrainingManagementController from '../../../trainingManagement.controller';

class MDCategoryController extends TrainingManagementController {
    constructor(tmjobtypeservice, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('mdCategory', dataService, tmjobtypedomain, tmjobtypeservice, $state, $stateParams, $q, $scope);
        this.domain = tmjobtypedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdCategoryService = tmjobtypeservice;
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
        this.domain.dispatchEvent('SAVE_DATA');
    }

    saveData(record) {
        record = angular.copy(record);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         this.domain.newRecord,
            "jobTypeRecord": record,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.saveUpdateTmJobCode( params )
            .then( data => {
                $log.info( 'tmjobCode: ', data );
                if ( data.data.message ) {
                    let message = this.getVariMessage(data.data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    message = message.replace("%1%", this.vari[0].JOB_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data.data.jobTypeRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.jobTypeRecord );
                        this.domain.currentGridResults.push(data.data.jobTypeRecord);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.data.jobTypeRecord;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.jobTypeRecord;
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let record = angular.copy(this.domain.currentSelectedRecord);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         false,
            "jobTypeRecord": record,
            "businessUnit":  this.userData.businessUnit
        };
        params.jobTypeRecord.RStatus = "I";

        this.dataService.saveUpdateTmJobCode( params )
            .then( data => {
                $log.info( 'tmJobCode: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0][data.data.message]);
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
                        this.domain.dispatchEvent('DELETE_DATA');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].JOB_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let record = angular.copy(this.domain.currentSelectedRecord);
                    record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
                    let params = {
                        "isNew":         false,
                        "jobTypeRecord": record,
                        "businessUnit":  this.userData.businessUnit,
                        "reactivating":  true
                    };
                    params.jobTypeRecord.RStatus = "A";

                    this.dataService.saveUpdateTmJobCode( params )
                        .then( data => {
                            $log.info( 'tmjobcode: ', data );
                            if ( data.data.message ) {
                                let message = this.getVariMessage(data.data.message);
                                // DUPLICATE_RECORD_IN_OTHER_BU
                                message = message.replace("%1%", this.vari[0].JOB_CODE);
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
                                    this.domain.dispatchEvent('DELETE_DATA');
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
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmjobtype.tmjobtypelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmjobtype.tmjobtypequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmjobtype.tmjobtypeformview');
    }
}

export default MDCategoryController;
