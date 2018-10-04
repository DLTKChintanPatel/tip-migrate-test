// LINT_TAG 72C6314D14AFFDD12EB9F4D3ED3A6CED53A6EC547569F5038585BE5E69376623
'use strict';
import $log from 'hlog';
import WorkShiftController from '../workShift.controller'

class WorkShiftQueryController extends WorkShiftController {
    constructor(workShiftQueryService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, $location, $timeout, workShiftService) {
        super("workShiftQuery", workShiftQueryService, dataService, $state, workShiftDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.workShiftQueryService = workShiftQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workShiftService = workShiftService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.workshift")) {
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
            workShift: this.domain.queryData.workShift,
            workShiftDesc: this.domain.queryData.workShiftDesc,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.workShiftQueryService.getWorkShiftList(params)
            .then(data => {
                $log.info('workShiftList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.workShiftList;
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.workshift.workshiftlist');
                }
            });
    }

}

export default WorkShiftQueryController;
