// LINT_TAG 1C7CC3F330C4481B0CA2ABFAFA56FFC3BC89611841B0AC9E7B29A712AD91CFEF
'use strict';

class ChTypeRelProductGroupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToProductGroupList(params) {
        return this.dataService.getChTypeToProductGroupList(params).then(result => result.data);
    }

    saveUpdateChTypeToProductGroup(params) {
        return this.dataService.saveUpdateChTypeToProductGroup(params).then(result => result.data);
    }

    deleteChTypeToProductGroup(params) {
        return this.dataService.deleteChTypeToProductGroup(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'productGroup',
                caption: lang.FPODUCT_GROUP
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
        return new ChTypeRelProductGroupService(dataService);
    }
}

ChTypeRelProductGroupService.factory.$inject = ['dataService'];
export default ChTypeRelProductGroupService;