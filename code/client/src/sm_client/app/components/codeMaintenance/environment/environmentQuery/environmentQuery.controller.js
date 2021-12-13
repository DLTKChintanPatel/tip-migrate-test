// LINT_TAG A8405862E3039DF8D6CA5549B748B23760E1B5921DF9CC45CCD708CD7BEA349
'use strict';
import $log from 'hlog';
import EnvironmentController from '../environment.controller';

class EnvironmentQueryController extends EnvironmentController {
    constructor(environmentQueryService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $location, $timeout, environmentService, messageDialogBoxService) {
        super("environmentQuery", environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.environmentQueryService = environmentQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.environmentService = environmentService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.environment")) {
            this.domain.clear();
            this.domain.showReactivate = false;
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "environment":     this.domain.queryData.environment,
            "environmentDesc": this.domain.queryData.environmentDesc,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.environmentQueryService.getEnvironmentList(params)
            .then(data => {
                $log.info('environmentList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.environmentList.map(row => {
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.domain.showReactivate = !this.domain.active;
                    this.$state.go('app.codemaintenance.environment.environmentlist');
                }
            });
    }
}

export default EnvironmentQueryController;
