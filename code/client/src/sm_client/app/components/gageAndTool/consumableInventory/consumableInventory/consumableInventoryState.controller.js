// LINT_TAG 1372C0B5E8D53514FA07463D1B96190D6EE6C63CE7AABD9E2CE415447DC8312E
'use strict';

import ConsumableInventoryController from './consumableInventory.controller';

class ConsumableInventoryStateController extends ConsumableInventoryController {
    constructor(dataService, consumableInventoryDomain, consumableInventoryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('consumableinventory', dataService, consumableInventoryDomain, consumableInventoryService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ConsumableInventoryStateController;