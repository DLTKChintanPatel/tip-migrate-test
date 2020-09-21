// LINT_TAG EC2DCAC49CE836DF094544042CF61DF81D54A9CD1060D496A16D23DBED2B2FE3
'use strict';
import AdvProductQualityController from './advProductQuality.controller';

class AdvProductQualityStateController extends AdvProductQualityController {
    constructor(dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('advproductquality', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default AdvProductQualityStateController;