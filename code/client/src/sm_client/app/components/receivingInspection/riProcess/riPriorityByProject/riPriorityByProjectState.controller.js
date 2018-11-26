// LINT_TAG B21050912D0D0CD621D6182186DD94F0A2BA2AB75D3AC21DE921ACA756529576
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