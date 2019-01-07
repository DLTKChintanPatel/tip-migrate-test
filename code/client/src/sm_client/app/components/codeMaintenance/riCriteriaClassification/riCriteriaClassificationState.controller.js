// LINT_TAG 66C5134E5F6A1FBFB6BC71FC68CD8C4A35EEBDBD5A8EDD42B7C7220755216590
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