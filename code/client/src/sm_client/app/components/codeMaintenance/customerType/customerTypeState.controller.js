// LINT_TAG B1C2770AD382C6B70CDA3B61C6E46A48332FA2485A46A57C49C7483C100C50DB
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