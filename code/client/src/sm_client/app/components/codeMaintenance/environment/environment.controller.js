// LINT_TAG F55E651FB0F456C1DF45E3D41501933B6B0033090C223F9C7ECD14A91B9E06AA
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class EnvironmentController extends ComponentController {
    constructor(name, environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, environmentDomain);
        this.domain = environmentDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.environmentService = environmentService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.messageDialogBoxService = messageDialogBoxService;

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
        if (this.userData.menuAccessMap["CHfrmChEnvironment509"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEnvironmentGridResults && this.domain.currentEnvironmentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEnvironmentGridResults && this.domain.currentEnvironmentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentEnvironmentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEnvironmentGridResults && this.domain.currentEnvironmentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentEnvironmentGridResults && this.domain.currentEnvironmentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentEnvironmentGridResults.length - 1;
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('ENVIRONMENT_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentEnvironmentGridResults.length && this.domain.currentSelectedRecord && this.domain.currentRecordIndex != this.domain.currentEnvironmentGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentEnvironmentGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ENVIRONMENT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "environment": {
                ...this.domain.currentSelectedRecord,
                "rstatus": reactivate ? 'A' : 'I',
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };
        if (reactivate) {
            params.isReactivating = true;
        }

        this.environmentService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ENVIRONMENT);
                angular.element('#warningEnvironment').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentEnvironmentGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentEnvironmentGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentEnvironmentGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_ENVIRONMENT_RECORD');
    }

    createNewEnvironment() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.environment.environmentformview');
        this.segmentScope.$broadcast('CREATE_ENVIRONMENT_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_ENVIRONMENT_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_ENVIRONMENT_CHANGES');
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
        angular.element('#warningEnvironment').modal('show');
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

export default EnvironmentController;
