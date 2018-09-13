// LINT_TAG A73C56F41032F4F8CD1E9879104F0CD23CC64FCC28AF3FD201521B42B42A2C62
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
