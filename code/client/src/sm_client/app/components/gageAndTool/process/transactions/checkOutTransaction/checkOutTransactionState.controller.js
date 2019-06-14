// LINT_TAG DA2A3B0931880F1FB42C2A075BB75BB1EAD9658BC1C0373ABD0CEC6A0C48993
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