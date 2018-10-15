// LINT_TAG 4973AF453C0126B03C9319DD3A01EE4230E56439A9091EFD6610FB17EB7DFFB8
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