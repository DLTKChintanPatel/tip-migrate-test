// LINT_TAG C4B0DF10F16304C3FE5F06B7B02E0AC0A4D5A4F955C493B275DF3D67E147B0A2
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class GlobalProductParametersController extends ComponentController {
    constructor(name, dataService, globalproductparametersdomain, globalproductparametersservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = globalproductparametersdomain;
        this.globalproductparametersservice = globalproductparametersservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        if ($stateParams && $stateParams.accessType) {
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
    }

    cancelData() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginal);
        this.domain.saveCancel();
    }

    saveData() {
        let params = {
            ...this.domain.currentSelectedRecord,
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.updateGSetup( params )
            .then( result => {
                if ( result.data.message ) {
                    this.Scope.$emit("SET_WARNING_MESS", this.getVariMessage(result.data.message));
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.setCurrentSelected(result.data);
                    this.Scope.$broadcast('RECORD_SAVED');
                    if (this.domain.historyVisible) {
                        this.domain.historyGridData.unshift(result.data);
                        this.domain.currentRecordIndex = 0;
                    }
                    this.domain.saveCancel();
                }
            } );
    }

    showHistory() {
        this.domain.historyVisible = true;
        this.navToHistory();
    }

    showCurrent() {
        this.domain.historyVisible = false;
        this.firstRecord();
        this.navToActivation();
    }

    prevRecord() {
        if (this.domain.historyGridData && this.domain.historyGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.historyGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.historyGridData && this.domain.historyGridData.length > 1 && this.domain.currentRecordIndex < this.domain.historyGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.historyGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.historyGridData && this.domain.historyGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.historyGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.historyGridData && this.domain.historyGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.historyGridData.length - 1;
            this.setRecord(this.domain.historyGridData[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.historyGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.historyGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.historyGridData.length - 1 ) ) ? true : false;
    }

    setRecord(record) {
        this.domain.setCurrentSelected(record);
        this.Scope.$broadcast('HISTORY_RECORD_CHANGED');
    }

    navToActivation() {
        this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametersactivation');
    }

    navToHistory() {
        this.$state.go('app.accesscontrol.globalproductparameters.globalproductparametershistory');
    }
}
export default GlobalProductParametersController;