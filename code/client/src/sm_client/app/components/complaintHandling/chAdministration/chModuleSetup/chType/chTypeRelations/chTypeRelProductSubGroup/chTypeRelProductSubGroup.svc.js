// LINT_TAG 41F63386196444DF566C5CB5C517FB3AC1B7365CB3EFD0D379ECC16C6DBB5C53
'use strict';

class ChTypeRelProductSubGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToProductSubGroupList(params) {
        return this.dataService.getChTypeToProductSubGroupList(params).then(result => result.data);
    }

    saveUpdateChTypeToProductSubGroup(params) {
        return this.dataService.saveUpdateChTypeToProductSubGroup(params).then(result => result.data);
    }

    deleteChTypeToProductSubGroup(params) {
        return this.dataService.deleteChTypeToProductSubGroup(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'productSubgroup',
                caption: lang.PRODUCT_SUB_GROUP
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelProductSubGroupService(dataService);
    }
}

ChTypeRelProductSubGroupService.factory.$inject = ['dataService'];
export default ChTypeRelProductSubGroupService;