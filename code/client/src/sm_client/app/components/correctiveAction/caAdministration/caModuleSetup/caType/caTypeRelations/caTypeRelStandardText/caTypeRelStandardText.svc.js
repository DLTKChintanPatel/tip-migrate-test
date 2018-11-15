// LINT_TAG 188DB564BC235F60798C468671B905BB001EA7CA8ED4438DDAF838B588069DB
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