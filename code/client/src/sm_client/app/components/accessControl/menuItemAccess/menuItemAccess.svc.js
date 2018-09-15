// LINT_TAG 821C047741EA46FC6CBDF9D9E7377EBBE02078231C8EADBB00742E82BE726175
'use strict';

class MenuItemAccessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // All the service functions for MenuItemAccess will go here.

    static factory(dataService) {
        return new MenuItemAccessService(dataService);
    }
}

MenuItemAccessService.factory.$inject = ['dataService'];
export default MenuItemAccessService;