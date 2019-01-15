// LINT_TAG AB46753D3126FB3F77A145A3AB72132B2FE58D2CDE523C1D7286522021B4E9B7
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