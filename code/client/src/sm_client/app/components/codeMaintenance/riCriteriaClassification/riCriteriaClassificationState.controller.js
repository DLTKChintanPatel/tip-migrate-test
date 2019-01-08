// LINT_TAG 9928A94AB91A8A54EE5410B5058A6BEFE47A3C694BC9D6896F810679402DFD6E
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