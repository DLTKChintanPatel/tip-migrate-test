// LINT_TAG F34AF5EC9F41D6D3AC613C18B5CAC01BA3358437C8142EA3907517C4811CA4AA
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class TaskCodeController extends ComponentController {
    constructor(name, taskCodeService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = taskCodeDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.taskCodeService = taskCodeService;
        this.vari = this.dataService.returnLanguage();
        console.log("TaskCode:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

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
        let accessType = this.userData.menuAccessMap.ACfrmGTaskCodes330.accessType;
        if(accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTaskCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTaskCodeGridResults.length - 1;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('TASK_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let params = {
            taskCodeRecord: {
                ...this.domain.currentSelectedRecord,
                appliesToDmViewer: this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                rstatus: 'A'
            },
            isNew: false
        };

        this.taskCodeService.deleteOrReactivateTaskCodeRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            taskCodeRecord: {
                ...this.domain.currentSelectedRecord,
                appliesToDmViewer: this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                rstatus: 'I'
            },
            isNew: false
        };

        this.taskCodeService.deleteOrReactivateTaskCodeRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentTaskCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(taskCodeRecord => !angular.equals(taskCodeRecord,this.domain.currentSelectedRecord));
        if (this.domain.currentTaskCodeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentTaskCodeGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_TASK_CODE_RECORD');
    }

    createNewTaskCode() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.taskCode.taskcodeformview');
        this.segmentScope.$broadcast('CREATE_TASK_CODE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_TASK_CODE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_TASK_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if( this.domain.recordEdited ) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default TaskCodeController;
