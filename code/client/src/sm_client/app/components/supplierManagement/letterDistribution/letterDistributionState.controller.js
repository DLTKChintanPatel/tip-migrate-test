// LINT_TAG D14F28494A5F8291A35FDA4421502416BF250EB5D1569B1D5BBD61701B1C5077
'use strict';
import LetterDistributionController from './letterDistribution.controller';

class LetterDistributionStateController extends LetterDistributionController {
    constructor(letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('letterdistribution', letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.scope.$broadcast('LETTER_DISTRIBUTION_GET_SETUP_DATA');
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default LetterDistributionStateController;