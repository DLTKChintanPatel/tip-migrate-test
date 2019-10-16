// LINT_TAG EEB6CA79943DB3B1A52AD93765C58F8C90B6FF79A2350101C5E312E87C1C1137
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