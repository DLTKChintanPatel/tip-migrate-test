// LINT_TAG DCB2413F76767FF8041786166A42031D7EA8C1A82C1E37C86BC3C993A3F34ADE
'use strict';
import $log from 'hlog';
import ProjectController from '../project.controller';

class ProjectQueryController extends ProjectController {
    constructor(projectQueryService, dataService, $state, projectDomain, $stateParams, $q, $scope, $location, $timeout, projectService, messageDialogBoxService) {
        super("projectQuery", projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
        this.domain.active = true;
        this.domain.queryData = {
            "contractType":  "",
            "usingChildren": false
        };
        this.domain.active = true;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "project":         this.domain.queryData.project,
            "projectDesc":     this.domain.queryData.projectDesc,
            "contract":        this.domain.queryData.contract,
            "priorityRating":  this.domain.queryData.priorityRating,
            "contractType":    this.domain.queryData.contractType,
            "appliesToFracas": this.domain.queryData.appliesToFracas == true ? 'T' : (this.domain.queryData.appliesToFracas == false ? 'F' : null),
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "loginId":         this.userData.loginId,
            "queryLbu":        this.domain.queryData.usingChildren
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
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.uiRouter.stateService.go('app.codemaintenance.project.projectlist');
                }
            });
    }
}

export default ProjectQueryController;
