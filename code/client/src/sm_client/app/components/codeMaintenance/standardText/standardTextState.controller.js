// LINT_TAG 58416830E06F62E111C8B52C803DCAB7CDF283CAB7EDA7EBF914DE17859A2AA4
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