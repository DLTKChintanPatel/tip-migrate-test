// LINT_TAG E51042F1D43BACC61B0FDA1677D22F4DDB231AEBB54137A8A57789F28B883F29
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