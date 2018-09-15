// LINT_TAG 9FB5CDBE1E467585B7330933771214260B99ACEE2FE344717D941B5CC4AE2137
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