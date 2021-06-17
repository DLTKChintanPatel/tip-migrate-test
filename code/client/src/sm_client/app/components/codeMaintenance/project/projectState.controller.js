// LINT_TAG ED247CD5E36FF2960784FB84440AE944780F871A2D43292EB390A694032A722C
'use strict';
import ProjectController from './project.controller';

class ProjectStateController extends ProjectController {
    constructor(dataService, projectDomain, projectService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('project', projectService, dataService, $state, projectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ProjectStateController;
