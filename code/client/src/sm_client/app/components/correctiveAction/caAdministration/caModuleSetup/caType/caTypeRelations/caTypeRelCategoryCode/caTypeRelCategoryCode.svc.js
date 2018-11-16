// LINT_TAG CF6B4577A6F2A6DECC1158F06F9E2A9D8D1C749B911C14E31A67E43C686E3DE7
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