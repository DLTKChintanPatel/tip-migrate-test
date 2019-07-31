// LINT_TAG 848A1F9662D80FCFB4C9BFD4A52B066D26C2C5057E789915DBABA6FA7ACD3EB1
'use strict';
import BusinessUnitEmailIntegrationController from './businessUnitEmailIntegration.controller';

class BusinessUnitEmailIntegrationStateController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default BusinessUnitEmailIntegrationStateController;