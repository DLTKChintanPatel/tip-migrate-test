// LINT_TAG 13379F3E5853FA055C31AA8A41C28070E5B2C9CB15F07D9050E7D77247FF5CF6
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller'

class FromCustomerController extends CheckInTransactionController {
    constructor(gtInFromCustomerService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("fromCustomer", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.fromState = $stateParams.fromState;
        this.gtInFromCustomerService = gtInFromCustomerService;
        this.parentScope = $scope.$parent.$parent.vm;

    }

}

export default FromCustomerController;
