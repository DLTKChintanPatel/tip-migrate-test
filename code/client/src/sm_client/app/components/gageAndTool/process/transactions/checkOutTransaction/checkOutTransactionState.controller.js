// LINT_TAG C62C0191C2C75353FBFAD206539C4134F63F98B62339E9A284FD73B635363E97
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