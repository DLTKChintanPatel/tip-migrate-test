// LINT_TAG D8F25B5CD8075320487D13E05EDBD0E6BC3B087FBA5174E43F884F52133E349C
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
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.active = true;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "environment":     this.domain.queryData.environment,
            "environmentDesc": this.domain.queryData.environmentDesc,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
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
                    this.$state.go('app.codemaintenance.environment.environmentlist');
                }
            });
    }
}

export default EnvironmentQueryController;
