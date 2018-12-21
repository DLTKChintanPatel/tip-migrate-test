// LINT_TAG 733E280D3E6FA881D21DA9D2045BF30BB5E54503BA291A23F272B37556D09A70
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
        
        this.domain.readOnly = !this.userData.menuAccessMap.SPCfrmSpcPastResults302 || this.userData.menuAccessMap.SPCfrmSpcPastResults302 !== 'E' || this.userData.businessUnitObj.buIsMasterBu !== 'F';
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
