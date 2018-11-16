// LINT_TAG D65DD1F2392653A068FC1A054D1EB010F7AD7034D04A6894ACE0E8A30F41B51C
'use strict';
import WarehouseController from './warehouse.controller'

class WarehouseStateController extends WarehouseController {
    constructor(dataService, warehouseDomain, warehouseService, $state, $stateParams, $q, $scope, $timeout) {
        super('warehouse', warehouseService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default WarehouseStateController;
