// LINT_TAG E0A78DC107E416B8027261FCF25B7B7E6FEE77BC0D912B1CD149B87E01D2810B
'use strict';
import $log from 'hlog';

import BusinessUnitIntegrationController from '../businessUnitIntegration.controller';

class BusinessUnitEmailIntegrationController extends BusinessUnitIntegrationController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, businessUnitSetupDomain, businessUnitEmailIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitEmailIntegrationService = businessUnitEmailIntegrationService;
    }
}

export default BusinessUnitEmailIntegrationController;
