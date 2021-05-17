// LINT_TAG 5EB3F55947B7755830D918F9096E9D7580C0419346B0BE7007468DE26DD16E85
'use strict';

class RskTypeRelCauseCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeCauseCdRelList(params) {
        return this.dataService.getRskTypeCauseCdRelList(params).then(result => result.data);
    }

    updateSaveRskTypeCauseCdRelRecord(params) {
        return this.dataService.updateSaveRskTypeCauseCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypeCauseCdRelRecord(params) {
        return this.dataService.deleteRskTypeCauseCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'causeCode',
                caption: lang.CAUSE_CODE
            },
            {
                alignment: 'center',
                dataField: 'causeLongDesc',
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
        return new RskTypeRelCauseCodeService(dataService);
    }
}

RskTypeRelCauseCodeService.factory.$inject = ['dataService'];
export default RskTypeRelCauseCodeService;