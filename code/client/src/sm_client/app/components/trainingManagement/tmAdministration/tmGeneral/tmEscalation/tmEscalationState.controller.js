// LINT_TAG AC7BE77DEB4E80DECB848EEADE9F446489D65FAC245BEE0297E2C99E6BD0B0D7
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