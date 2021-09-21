// LINT_TAG E122D3A44BCC476A51E3F74F913C8742D74CA676F59471B9B7581D5A62DB2641
'use strict';
import ChangePriorityController from './changePriority.controller';

class ChangePriorityStateController extends ChangePriorityController {
    constructor(dataService, changePriorityDomain, changePriorityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('changePriority', changePriorityService, dataService, $state, changePriorityDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ChangePriorityStateController;