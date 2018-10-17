// LINT_TAG D6768C39CA6A3B3A3B0F7E20E712F583F82AE29E1E7948CAD4E0871D8F168DA1
'use strict';

class MenuItemAccessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // All the service functions for MenuItemAccess will go here.
    getAllowedModules(params) {
        return this.dataService
            .getAllowedModules(params)
            .then(result => result.data);
    }

    static factory(dataService) {
        return new MenuItemAccessService(dataService);
    }
}

MenuItemAccessService.factory.$inject = ['dataService'];
export default MenuItemAccessService;
