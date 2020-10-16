// LINT_TAG 7CD478AFEAFD422873770445DBDF69CC4A2891FF5A4E2B4D9042C32C97B5248B
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ChEscalationController extends ComponentController {
    constructor(name, chEscalationService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.chEscalationService = chEscalationService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = chEscalationDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        console.log("ChEscalation:", this);
        if (!this.vari) {
            this.initLanguage(timeout);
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

        super.activate();

        if (!this.$state.previousState.name.includes("app.chescalation")) {
            this.domain.clear();
            this.domain.toggleBtn = this.vari[0].ALL_OPEN;
        }

        this.setAccess();
    }

    setAccess() {
        if (this.userData.menuAccessMap.CHfrmChEscalation508 && this.userData.menuAccessMap.CHfrmChEscalation508.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || this.domain.currentRecordIndex == this.domain.originalGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || !this.domain.currentRecordIndex;
    }

    disableSaveOrCancel() {
        return !this.domain.recordEdited || this.domain.isScreenReadOnly;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.Scope.$broadcast('CH_ESCALATION_RECORD_CHANGED');
    }

    cancelChanges() {
        this.clearFlags();
        this.Scope.$broadcast('CH_ESCALATION_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_CH_ESCALATION_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}

export default ChEscalationController;
