// LINT_TAG 7EC055623336B6F1E29302451A8BEC67BABB154EF96EBBAA0A0327955917FED9
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class TaskCodeController extends CodeMaintenanceController {
    constructor(taskcodeservice, dataService, $state, taskcodedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('taskCode', dataService, taskcodedomain, $state, $stateParams, $q, $scope);
        this.domain = taskcodedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.taskCodeService = taskcodeservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $log.info("StateParams:", $stateParams);
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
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

    saveData(record, memoText, textUpdated) {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let params = {
                "isNew":        this.domain.newRecord,
                "taskRecord":   record,
                "memoText":     memoText,
                "textUpdated":  textUpdated,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.saveUpdateTaskCode( params )
                .then( data => {
                    $log.info( 'saveUpdateTaskCode: ', data );
                    if ( data.data.message ) {
                        if ( data.data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.data.message == "DUPLICATE_RECORD_IN_OTHER_BU" ) {
                            let message = data.data.message;
                            this.warningMessage = this.getVariMessage(message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                            this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                            angular.element('#warningMess').modal('show');
                        } else if ( data.data.message == "ENTER_VALID_SKILL_LEVEL" ) {
                            this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].ENTER_VALID_SKILL_LEVEL);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.data.taskRecord;
                        this.addOrUpdateToGridList();
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                } );
        });
    }

    addOrUpdateToGridList() {
        if ( this.domain.newRecord ) {
            this.domain.originalGridData.push(this.domain.currentSelectedRecord);
            this.domain.currentTaskCodeGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentTaskCodeGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentTaskCodeGridResults, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            }
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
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
        });
    }

    createNewSegment() {
        this.navToFormViewTab({ 'createData': true });
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":        false,
            "taskRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.taskRecord.RStatus = "I";

        this.dataService.saveUpdateTaskCode( params )
            .then( data => {
                $log.info( 'saveUpdateTaskCode: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentTaskCodeGridResults.length > 0) {
                        this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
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

    removeFromGrid() {
        this.domain.currentTaskCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncTaskCodePk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.currentTaskCodeGridResults.length == 0) {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
            } else if (this.domain.currentRecordIndex == this.domain.currentTaskCodeGridResults.length) {
                this.domain.currentRecordIndex--;
            }
        }
    }

    reactivateSegment() {
        let params = {
            "isNew":          false,
            "taskRecord":     lodash.cloneDeep(this.domain.currentSelectedRecord),
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": true
        };
        params.taskRecord.RStatus = "A";

        this.dataService.saveUpdateTaskCode( params )
            .then( data => {
                $log.info( 'saveUpdateTaskCode: ', data );
                if ( data.data.message ) {
                    let message = data.data.message;
                    this.warningMessage = this.getVariMessage(message);
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
                    this.segmentScope.$emit("SET_WARNING_MESS", this.warningMessage);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentTaskCodeGridResults.length > 0) {
                        this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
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

    prevRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTaskCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTaskCodeGridResults.length - 1;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentTaskCodeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentTaskCodeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentTaskCodeGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.taskcode.taskcodelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.taskcode.taskcodequery');
    }

    navToFormViewTab(params) {
        this.$state.go('app.codemaintenance.taskcode.taskcodeformview', params, { "reload": 'app.codemaintenance.taskcode.taskcodeformview' });
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default TaskCodeController;
