// LINT_TAG EF297B331E93B9062A3893137EEE4F227EFC74C2E98BE5CED469E8A383117B5C
'use strict';
import ActionController from './action.controller'

class ActionStateController extends ActionController {
    constructor(dataService, $state, actionDomain, $stateParams, $q, $scope, $location, $timeout, actionService, messageDialogBoxService) {
        super('action', actionService, dataService, $state, actionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ActionStateController;
