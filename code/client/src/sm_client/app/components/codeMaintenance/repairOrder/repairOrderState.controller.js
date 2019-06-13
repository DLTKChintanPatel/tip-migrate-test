// LINT_TAG CFC5255FF2BD571900CB3DB3D1F63DC7F15588B47458CCA841D00C8956A88A99
'use strict';
import RepairOrderController from './repairOrder.controller';

class RepairOrderStateController extends RepairOrderController {
    constructor(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderStateController', repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default RepairOrderStateController;
