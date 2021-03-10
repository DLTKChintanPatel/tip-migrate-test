// LINT_TAG CE2E1A8B169F5B51795B29C4AC2BA89337C6979C12278E77DD15D40EA5520D7F
'use strict';
import FailureModeEffectsController from './failureModeEffects.controller';

class FailureModeEffectsStateController extends FailureModeEffectsController {
    constructor(dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('advproductquality', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default FailureModeEffectsStateController;