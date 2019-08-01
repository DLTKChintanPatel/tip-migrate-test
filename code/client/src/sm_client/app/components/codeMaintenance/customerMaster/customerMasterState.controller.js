// LINT_TAG 1A25BAD34377537664A4D27EE7EC44D5FAD1EF70C5BFB843BF1D9B8A83DAF617
'use strict';
import CustomerMasterController from './customerMaster.controller';

class CustomerMasterStateController extends CustomerMasterController {
    constructor(dataService, customermasterdomain, customermasterservice, $state, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService) {
        super('customerMaster', customermasterservice, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default CustomerMasterStateController;