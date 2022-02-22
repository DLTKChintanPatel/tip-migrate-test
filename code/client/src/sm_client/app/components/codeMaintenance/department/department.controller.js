// LINT_TAG B27C8C99C31789C07032F7FB902016224C6199ED050AA586310DDA7AA75654F4
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class DepartmentController extends ComponentController {
    constructor(name, departmentService, dataService, $state, departmentDomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = departmentDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.departmentService = departmentService;
        this.vari = this.dataService.returnLanguage();
        console.log("Department:", this);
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
        let accessType = this.userData.menuAccessMap.ACfrmGDepartments330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentDepartmentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentDepartmentGridResults && this.domain.currentDepartmentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentDepartmentGridResults.length - 1;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DEPARTMENT_RECORD_CHANGED');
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].DEPARTMENT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "departmentRecord": {
                            ...this.domain.currentSelectedRecord,
                            "appliesToDmViewer": this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                            "rstatus":           'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.departmentService.deleteOrReactivateDepartmentRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].DEPARTMENT);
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
            "departmentRecord": {
                ...this.domain.currentSelectedRecord,
                "appliesToDmViewer": this.domain.currentSelectedRecord.appliesToDmViewer ? 'T' : 'F',
                "rstatus":           'I'
            },
            "isNew": false
        };

        this.departmentService.deleteOrReactivateDepartmentRecord(params).then(data => {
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
        this.domain.currentDepartmentGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(departmentRecord => !angular.equals(departmentRecord, this.domain.currentSelectedRecord));
        if (this.domain.currentDepartmentGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentDepartmentGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentDepartmentGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_DEPARTMENT_RECORD');
    }

    createNewDepartment() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.department.departmentformview');
        this.segmentScope.$broadcast('CREATE_DEPARTMENT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_DEPARTMENT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_DEPARTMENT_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if ( this.domain.recordEdited ) {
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

export default DepartmentController;
