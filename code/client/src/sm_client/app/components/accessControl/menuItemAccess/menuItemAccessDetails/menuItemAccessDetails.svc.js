// LINT_TAG 1A2726C995E32617D79D536B0C152C810184E64B2EA073F854CDD2CFEB0B93F5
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