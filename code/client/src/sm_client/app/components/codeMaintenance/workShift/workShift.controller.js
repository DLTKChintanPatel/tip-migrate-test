// LINT_TAG AA971EF3F28F8ABC703F667767E88605895F2C004E01FE12E5F2856FB6A36106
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
        this.showTest = false;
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
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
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
                        "isNew":      false,
                        "reactivate": true
                    };

                    this.workShiftService.deleteOrReactivateWorkShiftRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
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
            "isNew":      false,
            "reactivate": false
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
        } else if (this.domain.currentRecordIndex == this.domain.currentWorkShiftGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_WORK_SHIFT_RECORD');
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

    // test conversion button
    openFileConversion() {
        this.filePath = "";
        angular.element("#testConversion").modal("show");
    }

    testFileConversion() {
        angular.element("#testConversion").modal("hide");
        let params = {};
        params.filePath = this.filePath;
        this.dataService.testConversion(params).then( result => {
            let data = result.data;
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show("Success", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    allowPrev() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.originalGridData && this.domain.originalGridData.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }
}

export default WorkShiftController;
