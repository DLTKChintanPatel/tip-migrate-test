// LINT_TAG 88A5FA2AB5EA980186A09FAFD3414818F86F4B6EAB547D88057A76EC240B5D48
'use strict';
import WarehouseController from './warehouse.controller';

class WarehouseStateController extends WarehouseController {
    constructor(dataService, warehouseDomain, warehouseService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('warehouse', warehouseService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default WarehouseStateController;
