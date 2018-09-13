// LINT_TAG 84D6B885906AA11A647D891B7FA36DCC8DBF2736659E410BD63035ABC5676337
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