// LINT_TAG D4C0509CB62A47CAA8D911FCD6D3192F931ACAD1D3A49DC70C015595B132E0DA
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
