// LINT_TAG AEB9F06C6D229070995D8DC838378FFF77C374832C557767438ABFBABC0FC931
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