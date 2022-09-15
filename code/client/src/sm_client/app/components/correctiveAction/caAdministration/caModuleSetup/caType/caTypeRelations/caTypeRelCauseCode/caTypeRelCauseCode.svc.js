// LINT_TAG 459C9F49BD3860DDBE7E3208926C9C085E4FE2EF2951A5260E5921292EB8F169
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
                "alignment": 'center',
                "dataField": 'causeCode',
                "caption":   lang.CAUSE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'causeLongDesc',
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
        return new CaTypeRelCauseCodeService(dataService);
    }
}

CaTypeRelCauseCodeService.factory.$inject = [ 'dataService' ];
export default CaTypeRelCauseCodeService;