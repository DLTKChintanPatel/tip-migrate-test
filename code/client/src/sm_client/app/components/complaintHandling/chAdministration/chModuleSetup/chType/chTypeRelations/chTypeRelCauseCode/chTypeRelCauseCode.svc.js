// LINT_TAG FE6132A8775FC07269BAC6319AFF7ED302D7AB193FA5DA931D66AE7C85166236
'use strict';

class ChTypeRelCauseCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToCauseCodeList(params) {
        return this.dataService.getChTypeToCauseCodeList(params).then(result => result.data);
    }

    saveUpdateChTypeToCauseCode(params) {
        return this.dataService.saveUpdateChTypeToCauseCode(params).then(result => result.data);
    }

    deleteChTypeToCauseCode(params) {
        return this.dataService.deleteChTypeToCauseCode(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'causeCode',
                caption: lang.CAUSE_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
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
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelCauseCodeService(dataService);
    }
}

ChTypeRelCauseCodeService.factory.$inject = ['dataService'];
export default ChTypeRelCauseCodeService;