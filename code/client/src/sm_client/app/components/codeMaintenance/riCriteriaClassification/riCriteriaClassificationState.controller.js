// LINT_TAG CE1886096E9B2689BABF0D91606EE90D355613FF1B2026E35F47EDA6AF5C1D84
'use strict';
import RiCriteriaClassificationController from './riCriteriaClassification.controller'

class RiCriteriaClassificationStateController extends RiCriteriaClassificationController {
    constructor(dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaClassificationService, messageDialogBoxService) {
        super('riCriteriaClassification', riCriteriaClassificationService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RiCriteriaClassificationStateController;