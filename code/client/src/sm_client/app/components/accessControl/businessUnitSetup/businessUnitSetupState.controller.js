// LINT_TAG 71ACADC45C5E8531A296D5922D3DA703FB4FEFDB1BAC3D15A8C9D6F495A91BA0
'use strict';
import BusinessUnitSetupController from './businessUnitSetup.controller';

class BusinessUnitSetupStateController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitSetup', dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default BusinessUnitSetupStateController;