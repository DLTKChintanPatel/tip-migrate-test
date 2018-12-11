// LINT_TAG 3203BE0200EA45A8E6E43F34BD6CA01ECB515D5F2256304FE333AA5E217530FA
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';

class SpcPastResultsController extends ComponentController {
    constructor(name, spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.spcPastResultsService = spcPastResultsService;
        this.dataService = dataService;
        this.$state = $state;
        this.domain = spcPastResultsDomain;
        this.Scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if(!this.$state.previousState.name.includes("app.statisticalprocesscontrol.spcpastresults")){
            this.domain.clear();
        }

        this.domain.readOnly = this.userData.menuAccessMap.SPCfrmSpcSetup481 && this.userData.menuAccessMap.SPCfrmSpcSetup481 === 'E';
        $log.info("SpcPastResults:", this);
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
    }

    prevRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('SPC_PAST_RESULTS_RECORD_CHANGED');
    }
}

export default SpcPastResultsController;
