// LINT_TAG 1DD88B30B5E22D51E8C684845F77C912833BB080E40B7945D8FBBA1BB53DA328
'use strict';
import $log from 'hlog';
import TmJobToSkillController from '../tmJobToSkill.controller';

class TmJobToSkillQueryController extends TmJobToSkillController {
    constructor(tmJobToSkillQueryService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $location, $timeout, tmJobToSkillService, messageDialogBoxService) {
        super("tmJobToSkillQuery", tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "jobCode":      this.domain.queryData.jobCode,
            "jobCodeDesc":  this.domain.queryData.jobCodeDesc,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.tmJobToSkillQueryService.getTmJobToSkillList(params)
            .then(data => {
                $log.info('tmJobToSkillList: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalRelationData = [];
                    this.domain.originalGridData = data.jobCodeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.$state.go('app.trainingmanagement.tmjobtoskill.tmjobtoskilllist');
                }
            });
    }
}

export default TmJobToSkillQueryController;
