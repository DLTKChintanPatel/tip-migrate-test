// LINT_TAG CF0433C4AA57CC54C482946C68450B070539D7C82DA105DD6A25B4E7A3EC469F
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