// LINT_TAG 259A09FBFD1C077480F43AB85C5954F944DA5131A3D7186942C1A38C22ED591E
'use strict';
import $log from 'hlog';
import MenuItemAccessController from '../menuItemAccess.controller';
import {openAccessControlModule} from '../../../common/moduleSetup/accessControlModule/accessControlModule.controller'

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

    openModuleSetup() {
        switch ( this.domain.currentSelectedModule ) {
            case "AC":
            {
                openAccessControlModule(this);
                break;
            }
        }
    }

}

export default MenuItemAccessDetailsController;
