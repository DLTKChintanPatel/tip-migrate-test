// LINT_TAG BB15CA390903D2D10CE37C500EC3F8237CE345CB8079DF2D02E97E3F98F80806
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