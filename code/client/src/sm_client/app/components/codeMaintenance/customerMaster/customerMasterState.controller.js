// LINT_TAG 9B12BC2D6F37107CB30C02619C9F3B12218C601EAA493C6A262E38A404D82F8D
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