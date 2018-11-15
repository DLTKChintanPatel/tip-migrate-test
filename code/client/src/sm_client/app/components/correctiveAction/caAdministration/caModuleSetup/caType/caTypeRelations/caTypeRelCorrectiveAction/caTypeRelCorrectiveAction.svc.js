// LINT_TAG 1258E0C91880D1A8743D4B0501A64A179763F07E6136A6FEAA06895D148384BD
'use strict';

class CaTypeRelCorrectiveActionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCorrectCdRelList(params) {
        return this.dataService.getCaTypeCorrectCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeCorrectCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeCorrectCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeCorrectCdRelRecord(params) {
        return this.dataService.deleteCaTypeCorrectCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'correctCode',
                caption: lang.CORRECTIVE_ACTION_CODE
            },
            {
                alignment: 'center',
                dataField: 'correctLongDesc',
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
        return new CaTypeRelCorrectiveActionService(dataService);
    }
}

CaTypeRelCorrectiveActionService.factory.$inject = ['dataService'];
export default CaTypeRelCorrectiveActionService;