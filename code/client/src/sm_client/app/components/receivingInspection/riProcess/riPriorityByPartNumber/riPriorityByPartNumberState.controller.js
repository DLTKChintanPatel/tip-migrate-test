// LINT_TAG 80C880C0A06464CBAF7811EA9596581D88FF24BAF5E860C308D94668273368B1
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