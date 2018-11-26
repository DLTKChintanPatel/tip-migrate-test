// LINT_TAG 91DC4C9BF3361D37BC2E8E170205D7DD4FFE87B06057327A585C8CCC9A5FDE1A
'use strict';
import RiPriorityByPoLineNumberController from './riPriorityByPoLineNumber.controller'

class RiPriorityByPoLineNumberStateController extends RiPriorityByPoLineNumberController {
    constructor(dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPoLineNumberService, messageDialogBoxService) {
        super('riPriorityByPoLineNumber', riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiPriorityByPoLineNumberStateController;