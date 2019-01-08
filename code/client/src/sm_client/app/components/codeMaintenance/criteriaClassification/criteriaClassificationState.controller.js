// LINT_TAG F5A9CF32EE257E6584801CCFCB85F3C82440A291E578910187BF2F9253180D58
'use strict';
import CriteriaClassificationController from './criteriaClassification.controller'

class CriteriaClassificationStateController extends CriteriaClassificationController {
    constructor(dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super('criteriaClassification', criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CriteriaClassificationStateController;