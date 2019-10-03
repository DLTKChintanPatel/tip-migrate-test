// LINT_TAG 7BC2D53A73463A9CF4614317C75B3D5381EC66EEE75F6DD8193D199BE11E6038
'use strict';
import businessUnitAutoSamplingController from './businessUnitAutoSampling.controller';

class businessUnitAutoSamplingStateController extends businessUnitAutoSamplingController {
    constructor(dataService, businessUnitAutoSamplingDomain, businessUnitSetupDomain, businessUnitAutoSamplingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitAutoSamplingController', dataService, businessUnitAutoSamplingDomain, businessUnitSetupDomain, businessUnitAutoSamplingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitAutoSamplingStateController;
