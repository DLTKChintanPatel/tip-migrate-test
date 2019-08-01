// LINT_TAG 24004E0AA450D8F0B97C73AB3C82C8D53D41361D5D804B690FF946BFD9979A33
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