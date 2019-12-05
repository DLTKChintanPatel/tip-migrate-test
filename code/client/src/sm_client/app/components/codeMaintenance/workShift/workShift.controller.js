// LINT_TAG C6922417BE192515F76F607156C035BB770222DCC8D5BDA89EF5056D34379727
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class WorkShiftController extends ComponentController {
    constructor(name, workShiftService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = workShiftDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.workShiftService = workShiftService;
        this.vari = this.dataService.returnLanguage();
        console.log("WorkShift:", this);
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
        let accessType = this.userData.menuAccessMap.ACfrmGWorkShift330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWorkShiftGridResults && this.domain.currentWorkShiftGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWorkShiftGridResults && this.domain.currentWorkShiftGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentWorkShiftGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWorkShiftGridResults && this.domain.currentWorkShiftGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWorkShiftGridResults && this.domain.currentWorkShiftGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentWorkShiftGridResults.length - 1;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('WORK_SHIFT_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "workShiftRecord": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus": 'A'
                        },
                        "isNew": false
                    };

                    this.workShiftService.deleteOrReactivateWorkShiftRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "workShiftRecord": {
                ...this.domain.currentSelectedRecord,
                "rstatus": 'I'
            },
            "isNew": false
        };

        this.workShiftService.deleteOrReactivateWorkShiftRecord(params).then(data => {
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
        this.domain.currentWorkShiftGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentWorkShiftGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
            this.segmentScope.$broadcast('DELETE_WORK_SHIFT_RECORD');
        } else if (this.domain.currentRecordIndex == this.domain.currentWorkShiftGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewWorkShift() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.workshift.workshiftformview');
        this.segmentScope.$broadcast('CREATE_WORK_SHIFT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_WORK_SHIFT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_WORK_SHIFT_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export default WorkShiftController;
