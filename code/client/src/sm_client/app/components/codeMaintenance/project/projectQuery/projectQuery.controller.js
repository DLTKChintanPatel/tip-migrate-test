// LINT_TAG 5ED1E844F89F887933A860F2AA1C6D7A916DE302B37C76FCEAA0A52A7437F99E
'use strict';
import $log from 'hlog';
import ProjectController from '../project.controller'

class ProjectQueryController extends ProjectController {
    constructor(projectQueryService, dataService, $state, projectDomain, $stateParams, $q, $scope, $location, $timeout, projectService) {
        super("projectQuery", projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.projectQueryService = projectQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.projectService = projectService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.project")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            contractType: ""
        };
    }

    queryData() {
        $log.info('queryData');
        let params = {
            project: this.domain.queryData.project,
            projectDesc: this.domain.queryData.projectDesc,
            contract: this.domain.queryData.contract,
            priorityRating: this.domain.queryData.priorityRating,
            contractType: this.domain.queryData.contractType,
            appliesToFracas: this.domain.queryData.appliesToFracas == true ? 'T' : (this.domain.queryData.appliesToFracas == false ? 'F' : null),
            rstatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        };
        this.projectQueryService.getProjectList(params)
            .then(data => {
                $log.info('projectList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.contractList.map(row => {
                        row.appliesToFracas = row.appliesToFracas == 'T' ? true : false;
                        row.useProjMrbAppr = row.useProjMrbAppr == 'T' ? true : false;
                        row.contractType = row.contractType ? row.contractType : '';
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.project.projectlist');
                }
            });
    }

}

export default ProjectQueryController;
