// LINT_TAG 3AAFE0CC0607B818D5EE4A62680D825BF5DD73785A30E8968BC736A865B79088
'use strict';
import businessUnitLetterDistributionController from './businessUnitLetterDistribution.controller';

class businessUnitLetterDistributionStateController extends businessUnitLetterDistributionController {
    constructor(dataService, businessUnitLetterDistributionDomain, businessUnitSetupDomain, businessUnitLetterDistributionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitLetterDistributionController', dataService, businessUnitLetterDistributionDomain, businessUnitSetupDomain, businessUnitLetterDistributionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default businessUnitLetterDistributionStateController;
