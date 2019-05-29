// LINT_TAG AB784EB34C0EA2041EA874289ECCA798E98F72A8A9FE46B98D5966835CB35DA0
'use strict';
import InventoryMasterController from './inventoryMaster.controller';

class InventoryMasterStateController extends InventoryMasterController {
    constructor(dataService, inventoryMasterDomain, inventoryMasterService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('inventorymaster', dataService, $state, $q, $scope, inventoryMasterDomain, inventoryMasterService, $stateParams, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();

        inventoryMasterDomain.clear();
    }

    activate() {
        super.activate();
    }
}

export default InventoryMasterStateController;
