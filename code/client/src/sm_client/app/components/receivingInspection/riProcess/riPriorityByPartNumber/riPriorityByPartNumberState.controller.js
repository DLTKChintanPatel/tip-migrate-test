// LINT_TAG 87DCC748EB8B1B9C7049DFE2E87F7037F2F538373A5FF9F4AA3E7F2CF46FFE4B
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