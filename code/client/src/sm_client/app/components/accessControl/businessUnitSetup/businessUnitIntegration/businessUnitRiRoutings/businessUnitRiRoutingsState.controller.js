// LINT_TAG 5F13B6C2F9E127DB3E82278AB9CBBC67ADE227B08E944BED7F7995F903B3E27F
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
