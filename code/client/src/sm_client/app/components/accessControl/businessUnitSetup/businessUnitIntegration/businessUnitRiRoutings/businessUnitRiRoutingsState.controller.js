// LINT_TAG F833F10C4FA9785612B51DE17812392C146A55E4CDD8999BDE8CF3B61463C105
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
