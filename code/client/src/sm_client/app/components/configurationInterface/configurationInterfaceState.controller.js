// LINT_TAG 701769EDB543D3F6A0FBB97863AF481175F957ABBCA137500DEEDB249879E0C1
'use strict';
import $log from 'hlog';
import configurationInterfaceController from './configurationInterface.controller';

class configurationInterfaceStateController extends configurationInterfaceController {
    constructor(dataService, configurationInterfacedomain, configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('configurationInterfaceController', dataService, configurationInterfacedomain, configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default configurationInterfaceStateController;