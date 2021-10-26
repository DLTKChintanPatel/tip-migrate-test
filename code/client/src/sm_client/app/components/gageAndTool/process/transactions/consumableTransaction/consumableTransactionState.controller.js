// LINT_TAG 4EC55F5A4CF11FF79BB5E1443A725B45F208AE28984BFAF90A94D00D255A5BF
'use strict';

import ConsumableTransactionController from './consumableTransaction.controller';

class ConsumableTransactionStateController extends ConsumableTransactionController {
    constructor(dataService, consumableTransactionDomain, consumableTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('consumableTransaction', dataService, consumableTransactionDomain, consumableTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ConsumableTransactionStateController;