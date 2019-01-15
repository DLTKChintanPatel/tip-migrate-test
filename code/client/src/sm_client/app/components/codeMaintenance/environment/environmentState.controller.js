// LINT_TAG CCFFB8A2261CF6CFE5482C48E8524C6216057D763806A0D961D8C27C225C360A
'use strict';
import EnvironmentController from './environment.controller'

class EnvironmentStateController extends EnvironmentController {
    constructor(dataService, environmentDomain, environmentService, $state, $stateParams, $q, $scope, $timeout) {
        super('environment', environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default EnvironmentStateController;
