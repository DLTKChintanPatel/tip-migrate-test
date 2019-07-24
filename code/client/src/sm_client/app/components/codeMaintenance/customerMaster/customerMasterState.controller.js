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