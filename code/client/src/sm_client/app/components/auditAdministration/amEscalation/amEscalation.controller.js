// LINT_TAG 1F56FC9651EB1A7E7B97BE86F85DFC81256F2B099F7C8714DD40E998D291D308
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class AmEscalationController extends ComponentController {
    constructor(name, dataService, amescalationdomain, amescalationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, $timeout);
        this.domain = amescalationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        this.state = $state;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.amescalationservice = amescalationservice;
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.userData.menuAccessMap.AMfrmAmEscalation389.accessType == 'E') {
            this.domain.readOnly = false;
        } else if (this.userData.menuAccessMap.AMfrmAmEscalation389.accessType == 'V') {
            this.domain.readOnly = true;
        } else {
            // shouldn't be here
        }

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("amEscalation tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordChanged) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    setRecord(record) {
        this.domain.setCurrentEsc(record);
        this.relationScope.$broadcast('AM_ESC_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.amEscalationGridData && this.domain.amEscalationGridData.length && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.amEscalationGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.amEscalationGridData && this.domain.amEscalationGridData.length && this.domain.currentRecordIndex < this.domain.amEscalationGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.amEscalationGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.amEscalationGridData && this.domain.amEscalationGridData.length) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.amEscalationGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.amEscalationGridData && this.domain.amEscalationGridData.length) {
            this.domain.currentRecordIndex = this.domain.amEscalationGridData.length - 1;
            this.setRecord(this.domain.amEscalationGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.amEscalationGridData && this.domain.amEscalationGridData.length && this.domain.currentRecordIndex > 0 && !this.domain.recordChanged;
    }

    allowNext() {
        return this.domain.amEscalationGridData && this.domain.amEscalationGridData.length && this.domain.currentRecordIndex < (this.domain.amEscalationGridData.length - 1) && !this.domain.recordChanged;
    }

    saveEscalation() {
        this.relationScope.$broadcast('AM_ESC_RECORD_SAVE');
    }

    cancelChanges() {
        this.relationScope.$broadcast('AM_ESC_RECORD_CANCEL');
    }

    
}

export default AmEscalationController;
