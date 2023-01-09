// LINT_TAG 5DCDF8C3CB3787BE417BEFAB5F7A6498D77AB9E267F772E97442FA0894CE3A2F
'use strict';

class CaTypeRelStandardTextService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeStdLnRelList(params) {
        return this.dataService.getCaTypeStdLnRelList(params).then(result => result.data);
    }

    updateSaveCaTypeStdLnRelRecord(params) {
        return this.dataService.updateSaveCaTypeStdLnRelRecord(params).then(result => result.data);
    }

    deleteCaTypeStdLnRelRecord(params) {
        return this.dataService.deleteCaTypeStdLnRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   lang.STANDARD_TEXT
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelStandardTextService(dataService);
    }
}

CaTypeRelStandardTextService.factory.$inject = [ 'dataService' ];
export default CaTypeRelStandardTextService;