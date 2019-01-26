// LINT_TAG 223F757C90526DDA623F5EF51546F27F959A456593BFE73731AA56A4FB64E3E3
'use strict';
import TmEscalationController from './tmEscalation.controller'

class TmEscalationStateController extends TmEscalationController {
    constructor(dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $location, $timeout, tmEscalationService, messageDialogBoxService) {
        super('tmEscalation', tmEscalationService, dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default TmEscalationStateController;