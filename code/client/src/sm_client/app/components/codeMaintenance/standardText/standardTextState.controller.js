// LINT_TAG 955EFEC3E316D83077C12CFA812E21BB2B458E5032234BA8A6A224E0EBDE7907
'use strict';
import StandardTextController from './standardText.controller'

class StandardTextStateController extends StandardTextController {
    constructor(dataService, $state, standardTextDomain, $stateParams, $q, $scope, $location, $timeout, standardTextService, messageDialogBoxService) {
        super('standardText', standardTextService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default StandardTextStateController;