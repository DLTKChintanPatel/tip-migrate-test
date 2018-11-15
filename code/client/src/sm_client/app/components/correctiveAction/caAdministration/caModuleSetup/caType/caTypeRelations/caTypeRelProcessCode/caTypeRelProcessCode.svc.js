// LINT_TAG 4F75E6BA7DD7FFAE1FB8D4D9493D398806889220576665B0581639DEDD8C7CF1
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