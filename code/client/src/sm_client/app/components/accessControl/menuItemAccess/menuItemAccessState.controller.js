// LINT_TAG 13575FD2CAF2F6566B09C2F2F0369D1890A9FE99B3655D5264EDBBC38E7FAF6B
'use strict';
import MenuItemAccessController from './menuItemAccess.controller'

class MenuItemAccessStateController extends MenuItemAccessController {
    constructor(dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q, $scope, $timeout) {
        super('menuItemAccess', dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();
    }
}

export default MenuItemAccessStateController;