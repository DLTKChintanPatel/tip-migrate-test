// LINT_TAG D54318A9683EC59F9DF5255C4175538A054969DC022FE65832B6B8BDD9C77B88
'use strict';

class MenuItemAccessDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let defaultColumnConfig = {
            allowFiltering: false,
            allowGrouping: false,
            allowReordering: false,
            allowSearch: false,
            allowSorting: false
        };
        let columns = [{
            alignment: 'left',
            dataField: 'menuItemDesc',
            caption: lang.MENU_ITEM,
            ...defaultColumnConfig
        }, {
            alignment: 'left',
            dataField: 'menuTypeDefinition',
            caption: lang.ITEM_TYPE,
            ...defaultColumnConfig
        }, {
            alignment: 'left',
            dataField: 'accessType',
            caption: lang.ACCESS_TYPE,
            lookup:{
                dataSource: ['E','V','N'],
            },
            ...defaultColumnConfig
        }];
        return columns;
    }

        // All the service functions for MenuItemAccess will go here.
    getAllowedModules(params) {
        return this.dataService
            .getAllowedModules(params)
            .then(result => result.data);
    }

    getMenuItemAccessList(params) {
        return this.dataService.getMenuItemAccessList(params).then(result => result.data);
    }

    saveMenuItemAccessList(params) {
        return this.dataService.saveMenuItemAccessList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new MenuItemAccessDetailsService(dataService);
    }
}

MenuItemAccessDetailsService.factory.$inject = ['dataService'];
export default MenuItemAccessDetailsService;
