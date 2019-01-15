// LINT_TAG 57CA8EC309FFB8486E2BB52DF77B6C7BCD1BC52BFD5AD46F3EB2A61895B72829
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
