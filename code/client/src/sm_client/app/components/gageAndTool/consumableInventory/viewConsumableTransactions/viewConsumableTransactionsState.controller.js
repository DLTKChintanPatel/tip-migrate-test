// LINT_TAG F5EAD9FA09413AB2F8948AC7DA028CE7CD5A1155E2509BE1523D66A48C246D5B
'use strict';

import ViewConsumableTransactionsController from './viewConsumableTransactions.controller';

class ViewConsumableTransactionsStateController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('viewconsumabletransactions', dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default ViewConsumableTransactionsStateController;