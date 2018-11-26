// LINT_TAG B5772287C3F4A8C8FCCE18F885DDF5F3CF6C270A878B73D524C0DB95033FF8FF
'use strict';
import RiPriorityByProjectController from './riPriorityByProject.controller'

class RiPriorityByProjectStateController extends RiPriorityByProjectController {
    constructor(dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super('riPriorityByProject', riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiPriorityByProjectStateController;