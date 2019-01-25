// LINT_TAG 3F6CDC68AE287D7D0F2A744347058570F19D0E43C83331569FB818024AF6A8A8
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