// LINT_TAG 8B6DBA8CC51FC3635CB108ECB24F62DD9DB0DE163678E24C4FD1977E9BB6BDC0
'use strict';
import EnvironmentController from './environment.controller';

class EnvironmentStateController extends EnvironmentController {
    constructor(dataService, environmentDomain, environmentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('environment', environmentService, dataService, $state, environmentDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default EnvironmentStateController;
