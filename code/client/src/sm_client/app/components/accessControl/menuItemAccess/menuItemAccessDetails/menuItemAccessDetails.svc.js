// LINT_TAG 24C1BDFF3EC4B9592D4FD0F6669351723F863834A8FEEEB226BB42BA966A61FE
'use strict';

class MenuItemAccessDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // All the service functions for MenuItemAccess will go here.

    static factory(dataService) {
        return new MenuItemAccessDetailsService(dataService);
    }
}

MenuItemAccessDetailsService.factory.$inject = ['dataService'];
export default MenuItemAccessDetailsService;