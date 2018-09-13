// LINT_TAG DEEE6ED3390989C68C680994A369F0872B64BEAC579F0D2410CF735333E809B6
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