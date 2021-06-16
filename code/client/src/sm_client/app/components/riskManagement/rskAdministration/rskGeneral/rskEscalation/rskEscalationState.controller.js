// LINT_TAG 52B2C0ED4C7749E434150219B28DD130165364AC6CEFC85EF86CBC6C24365305
'use strict';
import $log from 'hlog';
import RSKEscalationController from './rskEscalation.controller';

class RSKEscalationStateController extends RSKEscalationController {
    constructor(dataService, rskescalationdomain, rskescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super('rskEscalation', dataService, rskescalationdomain, rskescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RSKEscalationStateController;