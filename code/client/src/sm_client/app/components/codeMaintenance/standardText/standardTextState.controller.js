// LINT_TAG 40A55178F903523085957D39A205AB9F5AAD07F8055015A4481D46326B612100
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