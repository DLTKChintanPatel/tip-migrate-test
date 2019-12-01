// LINT_TAG 4302AF75AC9284053DFAE4A28661287F159862C6D3C4DC91BF2FC62BF0AB17D3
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
