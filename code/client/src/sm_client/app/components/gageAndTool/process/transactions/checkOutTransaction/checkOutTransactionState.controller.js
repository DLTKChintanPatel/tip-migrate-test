// LINT_TAG 173A2DD2FF5979EF741B8E9AB1EFAD07F0C587356560705B017B15C1E616CE3A
'use strict';
import CheckOutTransactionController from './checkOutTransaction.controller';

class CheckOutTransactionStateController extends CheckOutTransactionController {
    constructor(dataService, checkOutTransactionDomain, checkOutTransactionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('checkOutTransaction', checkOutTransactionService, dataService, $state, checkOutTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CheckOutTransactionStateController;