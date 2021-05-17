// LINT_TAG 1680ED347F51FD6330D90EE0033C8245703B3C98BEF6967AF778563DD210DACB
'use strict';

class RskTypeRelCategoryCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeCategoryCdRelList(params) {
        return this.dataService.getRskTypeCategoryCdRelList(params).then(result => result.data);
    }

    updateSaveRskTypeCategoryCdRelRecord(params) {
        return this.dataService.updateSaveRskTypeCategoryCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypeCategoryCdRelRecord(params) {
        return this.dataService.deleteRskTypeCategoryCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'caCategory',
                caption: lang.CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'categoryDesc',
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
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelCategoryCodeService(dataService);
    }
}

RskTypeRelCategoryCodeService.factory.$inject = ['dataService'];
export default RskTypeRelCategoryCodeService;