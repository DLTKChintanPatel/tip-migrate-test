// LINT_TAG 8E2170371AA52675BCADA0927DEA358C06773253A0DAEF91B479EF483B350F70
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
