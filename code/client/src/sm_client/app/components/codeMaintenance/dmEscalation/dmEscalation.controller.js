// LINT_TAG 51D4D802DA11197EA472B57B06CC4A9ECECEB633130E5AC67D8D3F636B38C3E1
'use strict';
import ComponentController from '../../components.controller';
//import GridController from '../../../../grid/grid.controller';

class DMEscalationController extends ComponentController {
    constructor(name, dmEscalationService, dataService, $state, domain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = domain;
        this.dmEscalationService = dmEscalationService;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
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
        if (!this.$state.previousState.name.includes("app.dmescalation")) {
            this.domain.clear();
        }

        this.validateUnAuthorizedAccess("DMfrmDmEscalation657", "NOT_AUTHORIZED");

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["DMfrmDmEscalation657"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridDataResults.length - 1;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DM_ESCALATION_RECORD_CHANGED');
    }

    canSaveOrCancel() {
        return this.domain.recordEdited;
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveEscalationData() {
        this.segmentScope.$broadcast('DM_ESCALATION_RECORD_SAVE');
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentGridDataResults.length && this.domain.currentRecordIndex != this.domain.currentGridDataResults.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentGridDataResults.length && this.domain.currentRecordIndex;
    }

    showWarningMessage(message) {
        let warningMessage = this.getVariMessage(message);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    convertStringToDate(data) {
        let result = angular.copy(data);
        if (this.objectIsEmpty(result)) {
            return {};
        } else if (!result.nextEscDate) {
            return result;
        }
        result.nextEscDate = new Date(result.nextEscDate);
        return result;
    }

    convertDateToString(data) {
        let result = angular.copy(data);
        if (!result.nextEscDate) {
            return result;
        }
        result.nextEscDate = this.dateToFrmtDate(result.nextEscDate);
        return result;
    }

    rowCancelChanges() {
        this.segmentScope.$broadcast('DM_ESCALATION_CANCEL_CHANGES');
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            if (this.name != 'dmEscalation') {
                this.showWarningMessage('SAVE_DATA_WARNING');
            }
            return true;
        }
        return false;
    }

    cleanup(eventType, event) {
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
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
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default DMEscalationController;
