// LINT_TAG C872156D9675A06CD5A3B4A15060166838D9F080CCAB2A2357703AD8998E8ED0
'use strict';

class CaTypeRelProcessCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeProcessCdRelList(params) {
        return this.dataService.getCaTypeProcessCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeProcessCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeProcessCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeProcessCdRelRecord(params) {
        return this.dataService.deleteCaTypeProcessCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            },
            {
                alignment: 'center',
                dataField: 'processDesc',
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
        return new CaTypeRelProcessCodeService(dataService);
    }
}

CaTypeRelProcessCodeService.factory.$inject = ['dataService'];
export default CaTypeRelProcessCodeService;