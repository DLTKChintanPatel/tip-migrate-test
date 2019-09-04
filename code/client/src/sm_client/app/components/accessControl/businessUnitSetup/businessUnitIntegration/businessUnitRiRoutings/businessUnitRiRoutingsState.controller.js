// LINT_TAG 90CEC7A1FFF050AD91DF42A2BDF361F03DFAE14071B12BABCA0BF1EC799D609D
'use strict';
import businessUnitRiRoutingsController from './businessUnitRiRoutings.controller';

class businessUnitRiRoutingsStateController extends businessUnitRiRoutingsController {
    constructor(dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, businessUnitRiRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitRiRoutingsController', dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, businessUnitRiRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitRiRoutingsStateController;
