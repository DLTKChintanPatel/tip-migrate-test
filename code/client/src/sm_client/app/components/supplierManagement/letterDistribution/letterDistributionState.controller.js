// LINT_TAG 8CF7C69A89B118004152A2FD2ECB5E13BF1FCFDE6263A5E00B02D751DE3C3BEA
'use strict';
import LetterDistributionController from './letterDistribution.controller';

class LetterDistributionStateController extends LetterDistributionController {
    constructor(letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('letterdistribution', letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default LetterDistributionStateController;