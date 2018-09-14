// LINT_TAG 67305CA1887D387BAABBE76C221741A5717013BC4CC8E7B576D0E63C7DA5BD8A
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