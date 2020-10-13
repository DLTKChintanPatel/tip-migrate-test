// LINT_TAG 63BF5C65E526A78FA0D6A007DA78A30060A7A42698BDA5C296B392941A633147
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