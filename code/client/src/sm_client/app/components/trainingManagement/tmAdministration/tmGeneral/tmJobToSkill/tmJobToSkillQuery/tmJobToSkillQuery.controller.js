// LINT_TAG 52E79CEE533B320D8A2BED85F662BF4E27C72BADBB20ABC00CE18CCD163B2810
'use strict';
import $log from 'hlog';
import TmJobToSkillController from '../tmJobToSkill.controller'

class TmJobToSkillQueryController extends TmJobToSkillController {
    constructor(tmJobToSkillQueryService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $location, $timeout, tmJobToSkillService, messageDialogBoxService) {
        super("tmJobToSkillQuery", tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmJobToSkillQueryService = tmJobToSkillQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmJobToSkillService = tmJobToSkillService;
        if (!this.$state.previousState.name.includes("app.trainingmanagement.tmjobtoskill")) {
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
            jobCode: this.domain.queryData.jobCode,
            jobCodeDesc: this.domain.queryData.jobCodeDesc,
            businessUnit: this.userData.businessUnit,
        };
        this.tmJobToSkillQueryService.getTmJobToSkillList(params)
            .then(data => {
                $log.info('tmJobToSkillList: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalGridData = data.jobCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.$state.go('app.trainingmanagement.tmjobtoskill.tmjobtoskilllist');
                }
            });
    }

}

export default TmJobToSkillQueryController;
