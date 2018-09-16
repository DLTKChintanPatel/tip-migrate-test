// LINT_TAG 259A09FBFD1C077480F43AB85C5954F944DA5131A3D7186942C1A38C22ED591E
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
