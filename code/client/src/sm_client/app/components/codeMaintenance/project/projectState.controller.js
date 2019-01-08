// LINT_TAG 8C5C182C26A2B228EB60A9B9E095652DEEA2484F920CF26190565868CDF7F016
'use strict';
import ProjectController from './project.controller'

class ProjectStateController extends ProjectController {
    constructor(dataService, projectDomain, projectService, $state, $stateParams, $q, $scope, $timeout) {
        super('project', projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ProjectStateController;
