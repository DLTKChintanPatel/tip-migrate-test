// LINT_TAG AC8ECAF350A96179D6575277B0AD5E1662E86703A70CF3C358C62D403B6CF7F6
'use strict';
import RiWarningController from './riWarning.controller';

class RiWarningStateController extends RiWarningController {
    constructor(dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout) {
        super('riwarning', dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiWarningStateController;