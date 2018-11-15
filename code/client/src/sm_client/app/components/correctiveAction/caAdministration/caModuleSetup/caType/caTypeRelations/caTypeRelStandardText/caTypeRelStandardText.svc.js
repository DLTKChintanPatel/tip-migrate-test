// LINT_TAG F4FF0C4D76184402F01A4B4D2928D2C09E484E7AFFF25360514018C9EED04441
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
                alignment: 'center',
                dataField: 'messagenum',
                caption: lang.STANDARD_TEXT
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
        return new CaTypeRelStandardTextService(dataService);
    }
}

CaTypeRelStandardTextService.factory.$inject = ['dataService'];
export default CaTypeRelStandardTextService;