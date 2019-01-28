// LINT_TAG D331371C0AE3217F807ECF0BE5867DDC9808162CDAA28C4E3FFD77837327AF5B
'use strict';
import ChEscalationController from './chEscalation.controller'

class ChEscalationStateController extends ChEscalationController {
    constructor(dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $location, $timeout, chEscalationService, messageDialogBoxService) {
        super('chEscalation', chEscalationService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChEscalationStateController;