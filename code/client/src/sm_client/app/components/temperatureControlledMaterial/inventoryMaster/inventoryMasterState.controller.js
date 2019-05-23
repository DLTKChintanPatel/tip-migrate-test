// LINT_TAG 54D85759C5C95B8CC8AEB6737CDFDDB14E710791D1F27EE85251694275815C58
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
