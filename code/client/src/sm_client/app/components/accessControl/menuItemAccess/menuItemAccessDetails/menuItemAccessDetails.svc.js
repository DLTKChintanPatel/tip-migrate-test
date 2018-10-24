// LINT_TAG 3BA8EBACFBE7274C07C83515A24E5DDC1D59B94E792106C86CE46C780880554B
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
