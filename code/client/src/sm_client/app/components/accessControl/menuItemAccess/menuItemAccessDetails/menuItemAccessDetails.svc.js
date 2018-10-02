// LINT_TAG DEDDD8AB06854E3DF7197F12288B248F44FC63AE41819CB654110759B3178726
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
