// LINT_TAG 475777401737ED3E0CC563A0871D40E68F6B839AE739015CFA406A2B3E650750
'use strict';

import SfeWorkOrderPriorityController from './sfeWorkOrderPriority.controller';

class SfeWorkOrderPriorityStateController extends SfeWorkOrderPriorityController {
    constructor(dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $location, $timeout, sfeWorkOrderPriorityService, messageDialogBoxService) {
        super('sfeWorkOrderPriority', sfeWorkOrderPriorityService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, messageDialogBoxService, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SfeWorkOrderPriorityStateController;