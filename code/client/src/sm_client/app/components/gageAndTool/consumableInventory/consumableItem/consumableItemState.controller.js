// LINT_TAG E59F47E005F65D0B73524442950CB6893BE8AD4D0C90C596C67D277B92B4F734
'use strict';

import ConsumableItemController from './consumableItem.controller';

class ConsumableItemStateController extends ConsumableItemController {
    constructor(dataService, consumableItemDomain, consumableItemService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('consumableitem', dataService, consumableItemDomain, consumableItemService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ConsumableItemStateController;