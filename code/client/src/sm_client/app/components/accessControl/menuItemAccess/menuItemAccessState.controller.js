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