// LINT_TAG 167F9CC61E0E63DDAE521B877D6F2E57BA2E3DCAF605AB97C6DDA3CB89819C9D
'use strict';
import $log from 'hlog';
import MenuItemAccessController from '../menuItemAccess.controller';

class MenuItemAccessDetailsController extends MenuItemAccessController {
    constructor(dataService, menuItemAccessDomain, menuItemAccessDetailsService, $state, $stateParams, $q, $scope, $timeout) {
        super('menuItemAccessDetails', dataService, menuItemAccessDomain, menuItemAccessDetailsService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.menuItemAccessDetailsScope = $scope;
        this.domain = menuItemAccessDomain;
        this.menuItemAccessDetailsService = menuItemAccessDetailsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

}

export default MenuItemAccessDetailsController;
