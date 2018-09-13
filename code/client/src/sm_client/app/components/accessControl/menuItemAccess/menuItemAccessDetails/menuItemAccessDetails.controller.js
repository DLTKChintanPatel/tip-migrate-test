// LINT_TAG 4EAF1B60445C58BD6C1214EE907E8E092C4226EB504F156238173854F485B1A0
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
