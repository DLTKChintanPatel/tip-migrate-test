// LINT_TAG D0235481A76167E187D75A4ECC5EFD5CCE0F8957F73C217081067C4527E51370
'use strict';
import BusinessUnitSetupController from './businessUnitSetup.controller'

class BusinessUnitSetupStateController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitSetup', dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default BusinessUnitSetupStateController;