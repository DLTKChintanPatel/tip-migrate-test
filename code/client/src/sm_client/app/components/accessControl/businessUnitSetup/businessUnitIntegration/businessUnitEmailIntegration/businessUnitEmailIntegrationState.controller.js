// LINT_TAG 5C67CD1058DC51F2ED30D2D0A1C606AB9EBB6B3BDB4ADF553C54C42BE1F9D1D0
'use strict';
import BusinessUnitEmailIntegrationController from './businessUnitEmailIntegration.controller';

class BusinessUnitEmailIntegrationStateController extends BusinessUnitEmailIntegrationController {
    constructor(dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitEmailIntegration', dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default BusinessUnitEmailIntegrationStateController;