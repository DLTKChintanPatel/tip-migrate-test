// LINT_TAG 1313EBB58B487DC40C1C4487A01DE14BE59E9AA79DD0AFF6EAA10B2A68D5997D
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
        this.defaultAccessType = "N";
        this.accessTypeOptions = ["E","V","N"];
        this.accessTypeChanged = false;
        if (!this.domain.currentSelectedModule){
            $state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
        }
    }

    setDefaultAccessType(){
        // TODO: change all access type setup
        this.accessTypeChanged = true;
    }

    loadMenuItemAccessList(){
        const params = {
            businessUnit: this.userData.businessUnit,
            securityGroup: this.domain.currentSelectedSecurityGroupRecord.securityGroup,
            moduleType: this.domain.currentSelectedModule
        };
        // TODO: do service call for fetching data
    }

}

export default MenuItemAccessDetailsController;
