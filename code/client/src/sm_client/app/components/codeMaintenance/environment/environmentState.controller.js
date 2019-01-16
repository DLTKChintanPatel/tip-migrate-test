// LINT_TAG 779C2667F282ADEE48AB4AEF1E70F4BD2E2CB59D282DF974C1DB50F7E84A4A2E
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
