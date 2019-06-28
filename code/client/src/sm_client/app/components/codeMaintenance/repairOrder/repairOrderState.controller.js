// LINT_TAG B2624BEFECAD03AF42871E56CED552DBB89AF1EF8938888430C22FD83920AE5A
'use strict';
import RepairOrderController from './repairOrder.controller';

class RepairOrderStateController extends RepairOrderController {
    constructor(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderStateController', repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RepairOrderStateController;
