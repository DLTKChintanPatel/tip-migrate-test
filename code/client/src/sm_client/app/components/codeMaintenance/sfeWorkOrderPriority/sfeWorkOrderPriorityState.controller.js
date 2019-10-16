// LINT_TAG 1CADEEF3D980DA7627B143FE6CC322328FCFF489F7EE18B46A430449F3A94D36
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