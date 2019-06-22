// LINT_TAG F54B735B8C4D27F32AAA341DD26B29A51603AD09E452C8CE502611921015A382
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