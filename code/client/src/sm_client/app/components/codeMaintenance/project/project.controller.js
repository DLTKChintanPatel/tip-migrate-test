// LINT_TAG 2CD0C968F1BA3C60120E29E75E120DA27AF5261F9A0E184E140C34306C01A47C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ProjectController extends ComponentController {
    constructor(name, projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = projectDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.projectService = projectService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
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

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmProject953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmProject953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProjectGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentProjectGridResults.length - 1;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('PROJECT_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex != this.domain.currentProjectGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        let warningMessage = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROJECT_CODE'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord(true);
            }
        });
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "contract": {
                ...this.domain.currentSelectedRecord,
                "appliesToFracas": this.domain.currentSelectedRecord.appliesToFracas == true ? 'T' : 'F',
                "useProjMrbAppr":  this.domain.currentSelectedRecord.useProjMrbAppr == true ? 'T' : 'F',
                "rStatus":         reactivate ? 'A' : 'I',
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };

        this.projectService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningProject').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex(row => row.project == this.domain.currentSelectedRecord.project && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.currentProjectGridResults.length > 0) {
            this.domain.currentProjectGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.currentProjectGridResults[this.domain.currentRecordIndex];
            this.domain.dispatchEvent('DELETE_PROJECT_RECORD');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.uiRouter.stateService.go('app.codemaintenance.project.projectquery');
        }
    }

    createNewProject() {
        this.domain.newRecord = true;
        this.uiRouter.stateService.go('app.codemaintenance.project.projectformview');
        this.domain.dispatchEvent('CREATE_PROJECT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_PROJECT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_PROJECT_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningProject').modal('show');
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningDepartment').modal('show');
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ProjectController;
