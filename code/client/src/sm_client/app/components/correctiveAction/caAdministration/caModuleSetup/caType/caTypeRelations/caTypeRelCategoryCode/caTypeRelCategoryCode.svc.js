// LINT_TAG 1680ED347F51FD6330D90EE0033C8245703B3C98BEF6967AF778563DD210DACB
'use strict';

class CaTypeRelCategoryCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCategoryCdRelList(params) {
        return this.dataService.getCaTypeCategoryCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeCategoryCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeCategoryCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeCategoryCdRelRecord(params) {
        return this.dataService.deleteCaTypeCategoryCdRelRecord(params).then(result => result.data);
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
        return new CaTypeRelCategoryCodeService(dataService);
    }
}

CaTypeRelCategoryCodeService.factory.$inject = ['dataService'];
export default CaTypeRelCategoryCodeService;