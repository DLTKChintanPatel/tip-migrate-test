// LINT_TAG 6C785113E86975981E3A3DD2C8C5ED5BF582A94683376E8C5DF985D902E68B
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
    
    getMenuGtAccessList(params){
        return this.dataService.getMenuGtAccessList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new MenuItemAccessService(dataService);
    }
}

MenuItemAccessService.factory.$inject = ['dataService'];
export default MenuItemAccessService;
