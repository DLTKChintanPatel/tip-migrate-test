// LINT_TAG 6CB61E0E110484402B07B97A985B9AE9D4FE9E9BB17C451F93A50748E210E4B8
'use strict';

class RskTypeRelStandardTextService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeStdLnRelList(params) {
        return this.dataService.getRskTypeStdLnRelList(params).then(result => result.data);
    }

    updateSaveRskTypeStdLnRelRecord(params) {
        return this.dataService.updateSaveRskTypeStdLnRelRecord(params).then(result => result.data);
    }

    deleteRskTypeStdLnRelRecord(params) {
        return this.dataService.deleteRskTypeStdLnRelRecord(params).then(result => result.data);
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
        return new RskTypeRelStandardTextService(dataService);
    }
}

RskTypeRelStandardTextService.factory.$inject = ['dataService'];
export default RskTypeRelStandardTextService;