// LINT_TAG D579944D5709834BE68EEBC98BB57918142FBC137DBE07A0A77D34E0E0662499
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
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelCorrectiveActionService(dataService);
    }
}

CaTypeRelCorrectiveActionService.factory.$inject = [ 'dataService' ];
export default CaTypeRelCorrectiveActionService;