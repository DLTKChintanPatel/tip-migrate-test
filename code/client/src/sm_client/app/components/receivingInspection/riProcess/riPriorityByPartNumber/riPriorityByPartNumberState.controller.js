// LINT_TAG 160FACF2DE966B9F9922834F4140BDC248AC9C3AA3CEC5B60BA4DD8CF170997B
'use strict';
import RiPriorityByPartNumberController from './riPriorityByPartNumber.controller'

class RiPriorityByPartNumberStateController extends RiPriorityByPartNumberController {
    constructor(dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super('riPriorityByPartNumber', riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiPriorityByPartNumberStateController;