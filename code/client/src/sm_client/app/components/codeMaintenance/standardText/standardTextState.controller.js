// LINT_TAG 30ADB08D0B3B34B4CD3779C922E019F596D96E68367F7EAAF904E4B6574E3651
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