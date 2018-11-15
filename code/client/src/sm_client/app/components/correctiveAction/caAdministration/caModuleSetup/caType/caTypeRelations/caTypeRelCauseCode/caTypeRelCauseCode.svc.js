// LINT_TAG 85E4CD91D1A943A35FE3C54DC2724C64BA9ADD54BC95DD54B788AAA30444114D
'use strict';

class CaTypeRelCauseCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCauseCdRelList(params) {
        return this.dataService.getCaTypeCauseCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeCauseCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeCauseCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeCauseCdRelRecord(params) {
        return this.dataService.deleteCaTypeCauseCdRelRecord(params).then(result => result.data);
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
        return new CaTypeRelCauseCodeService(dataService);
    }
}

CaTypeRelCauseCodeService.factory.$inject = ['dataService'];
export default CaTypeRelCauseCodeService;