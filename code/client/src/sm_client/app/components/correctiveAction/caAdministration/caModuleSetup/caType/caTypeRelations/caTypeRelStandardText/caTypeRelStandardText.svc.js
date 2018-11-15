// LINT_TAG F82C5173269FBB3FA5CE26582C696B36F463B6D49C7C4586021CD26B36B20AF6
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