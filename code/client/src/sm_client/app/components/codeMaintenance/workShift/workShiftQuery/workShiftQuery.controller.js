// LINT_TAG 35070666654FB5217F20B7E93FE4E0CA7885FC24754104D527A51B256BA2EBE3
'use strict';
import $log from 'hlog';
import WorkShiftController from '../workShift.controller'

class WorkShiftQueryController extends WorkShiftController {
    constructor(workShiftQueryService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, $location, $timeout, workShiftService, messageDialogBoxService) {
        super("workShiftQuery", workShiftQueryService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, messageDialogBoxService)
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
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
