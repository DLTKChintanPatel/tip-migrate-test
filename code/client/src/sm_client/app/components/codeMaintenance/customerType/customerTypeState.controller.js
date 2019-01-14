// LINT_TAG 707637E9BACE5E2B41A58978BAFE1053EC8DC2D0CD4B21521260E1B0FD1EC71B
'use strict';
import CustomerTypeController from './customerType.controller'

class CustomerTypeStateController extends CustomerTypeController {
    constructor(dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $location, $timeout, customerTypeService, messageDialogBoxService) {
        super('customerType', customerTypeService, dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CustomerTypeStateController;