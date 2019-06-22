// LINT_TAG 860C587B99FFBC5EE30E08F92E77BC719F3495893130B2F1CDC4FC01FA876873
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