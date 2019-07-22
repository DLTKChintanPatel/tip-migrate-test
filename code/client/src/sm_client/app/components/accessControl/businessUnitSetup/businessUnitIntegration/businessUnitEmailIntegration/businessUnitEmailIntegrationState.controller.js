// LINT_TAG 2724C066CA5B085F701D6AA221F6C2A9A7D4F205E8A912CA8E1FA0200F43CE53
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