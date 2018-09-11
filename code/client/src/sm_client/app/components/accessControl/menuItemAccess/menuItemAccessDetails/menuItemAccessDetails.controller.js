// LINT_TAG 5E16856B88B43FB44049B2A99FC470B29DAAD5F0E193E17016687895D0EC7292
'use strict';
import $log from 'hlog';
import MenuItemAccessController from '../menuItemAccess.controller';

class MenuItemAccessDetailsController extends MenuItemAccessController {
    constructor(dataService, menuItemAccessDomain, menuItemAccessDetailsService, $state, $stateParams, $q, $scope, timeout) {
        super('menuItemAccessDetails', dataService, $state, $q, $scope);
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
        // if (!this.userData.menuAccessMap.SNfrmSnSpecInstruct218) {
        //     this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
        //     this.$state.go('error', {
        //         data: this.warningMessage
        //     });
        // }
    }

}

export default MenuItemAccessDetailsController;
