// LINT_TAG 41B729699BF656E9565190A935B8F64AD2809EC34C2D6795E644036D0FB3CB3B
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