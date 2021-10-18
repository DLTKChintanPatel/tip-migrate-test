// LINT_TAG EC6C8611D72D4A24485A54BE763BC99FCD54AB69A2CC783230EB99B73208AF90
'use strict';

import ViewConsumableTransactionsController from '../viewConsumableTransactions.controller';

class ViewConsumableTransactionsFormViewController extends ViewConsumableTransactionsController {
    constructor(dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("viewconsumabletransactionsformview", dataService, viewConsumableTransactionsDomain, viewConsumableTransactionsFormViewService, $state, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        this.viewConsumableTransactionsFormViewService = viewConsumableTransactionsFormViewService;
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.record = null;
        }
        $scope.$on('RECORD_CHANGED', (event, arg) => {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
    }
}

export default ViewConsumableTransactionsFormViewController;