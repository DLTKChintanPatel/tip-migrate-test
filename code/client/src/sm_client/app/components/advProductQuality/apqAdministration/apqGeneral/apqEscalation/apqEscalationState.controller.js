// LINT_TAG 52B2C0ED4C7749E434150219B28DD130165364AC6CEFC85EF86CBC6C24365305
'use strict';
import $log from 'hlog';
import APQEscalationController from './apqEscalation.controller';

class APQEscalationStateController extends APQEscalationController {
    constructor(dataService, apqescalationdomain, apqescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super('apqEscalation', dataService, apqescalationdomain, apqescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default APQEscalationStateController;