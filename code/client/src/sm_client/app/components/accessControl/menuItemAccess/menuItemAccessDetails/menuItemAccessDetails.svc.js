// LINT_TAG 52B269153649D0B2F2ACD601622EA8DCE0304C53CB6F3508F22729CD6DD57FCE
'use strict';

class MenuItemAccessDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        var accessTypes = [
            { "dbValue": "E", "dispValue": "Edit Access" },
            { "dbValue": "V", "dispValue": "View Only Access" },
            { "dbValue": "N", "dispValue": "No Access" }
        ].sort((x, y) => x.dbValue.localeCompare(y.dbValue));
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
                dataSource: accessTypes,
                valueExpr:   'dbValue',
                displayExpr: 'dispValue'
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
