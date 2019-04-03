// LINT_TAG 7428C804ED2943185990F98882E6EA58583A554963B2588067401E1B22BA149
'use strict';
import ImSetupController from './imSetup.controller'

class ImSetupStateController extends ImSetupController {
    constructor(dataService, imSetupDomain, imSetupService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('imSetup', imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        this.getImSetupRevisionHistory();
        super.activate();
    }
}

export default ImSetupStateController;