// LINT_TAG 105AB9E801124694F1E11D6745E7552DCCB77BE74CFFC4BBA506314580505A1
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
