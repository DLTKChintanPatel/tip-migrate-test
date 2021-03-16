// LINT_TAG FA618629701987AEF1C5577F79203F6F7AEADF4491A1D3BC39B03DE3B64E8008
'use strict';
import FailureModeEffectsController from './failureModeEffects.controller';

class FailureModeEffectsStateController extends FailureModeEffectsController {
    constructor(dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super('failuremodeeffects', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default FailureModeEffectsStateController;