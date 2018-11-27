// LINT_TAG 481E64FDA1EF505754E391BF0CBCEABD1C57CD62F3AD5D3A8A3BC7B456CD1315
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