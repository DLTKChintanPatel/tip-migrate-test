// LINT_TAG 8EDDDE5738A5B1205524B7B804EE72E8972F6A18850FB6494EF928B80201096F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class RecordLockController extends ComponentController {
    constructor(name, recordLockService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = recordLockDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.recordLockService = recordLockService;
        this.vari = this.dataService.returnLanguage();
        this.readOnly = this.userData.menuAccessMap.ACfrmGLockFile326.accessType == 'E' ? false : true;
        console.log("RecordLock:", this);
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

        if (!this.$state.previousState.name.includes("app.codemaintenance.recordlock")) {
            this.domain.clear();
        }
    }

    prevRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentRecordLockGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentRecordLockGridResults.length - 1;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.currentRecordLockGridResults.length || this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.currentRecordLockGridResults.length || !this.domain.currentRecordIndex || this.domain.currentRecordIndex == 0;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('RECORD_LOCK_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0]['DELETE_RECORD_CONFIRM'];
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "recordLock": {
                ...this.domain.currentSelectedRecord
            }
        };

        this.recordLockService.deleteRecordLock(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.Scope.$broadcast('DELETE_DATA');
            }
        });
    }

    removeFromGrid() {
        this.domain.currentRecordLockGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentRecordLockGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_RECORD_LOCK_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_RECORD_LOCK_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}

export default RecordLockController;
