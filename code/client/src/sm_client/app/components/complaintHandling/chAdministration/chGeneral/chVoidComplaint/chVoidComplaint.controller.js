// LINT_TAG 35F6561CC445D0374F513F9EA422F49B0DE4BF3E47A4DA55DA9765C75B74A73B
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class ChVoidComplaintController extends ComponentController {
    constructor(name, chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = chVoidComplaintDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.chVoidComplaintService = chVoidComplaintService;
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

        super.activate();

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["CHfrmChVoid508"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.currentChVoidComplaintGridResults && this.domain.currentChVoidComplaintGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentChVoidComplaintGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentChVoidComplaintGridResults && this.domain.currentChVoidComplaintGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentChVoidComplaintGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentChVoidComplaintGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentChVoidComplaintGridResults && this.domain.currentChVoidComplaintGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentChVoidComplaintGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentChVoidComplaintGridResults && this.domain.currentChVoidComplaintGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentChVoidComplaintGridResults.length - 1;
            this.setRecord(this.domain.currentChVoidComplaintGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('CH_VOID_COMPLAINT_RECORD_CHANGED');
    }

    allowNext() {
        return this.domain.currentChVoidComplaintGridResults.length && this.domain.currentRecordIndex != this.domain.currentChVoidComplaintGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.currentChVoidComplaintGridResults.length && this.domain.currentRecordIndex;
    }
}

export default ChVoidComplaintController;
