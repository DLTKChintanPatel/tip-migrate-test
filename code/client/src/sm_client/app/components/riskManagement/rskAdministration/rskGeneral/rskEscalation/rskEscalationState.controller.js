// LINT_TAG AFA8DB9FA00C8F2E337D9EA6D7315EA5702F7CFFC1C1026AB0ADD9BAAA84895A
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