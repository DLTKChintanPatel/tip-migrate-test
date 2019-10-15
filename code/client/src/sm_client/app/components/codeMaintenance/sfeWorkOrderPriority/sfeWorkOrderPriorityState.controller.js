// LINT_TAG BA58932EF919DC617E2F80355F03E8D7DD1250C0AC04D25972345AF90C131411
'use strict';

import SfeWorkOrderPriorityController from './sfeWorkOrderPriority.controller';

class SfeWorkOrderPriorityStateController extends SfeWorkOrderPriorityController {
    constructor(dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $location, $timeout, sfeWorkOrderPriorityService, messageDialogBoxService) {
        super('sfeWorkOrderPriority', sfeWorkOrderPriorityService, dataService, $state, sfeWorkOrderPriorityDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default SfeWorkOrderPriorityStateController;