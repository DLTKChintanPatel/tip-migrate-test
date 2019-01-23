// LINT_TAG F955C05B86432AAE058A190676BD0B3C0294EC956A2E1563DA2688370D10C129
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