// LINT_TAG B9CD86D8489B01CD3417D802CE19FC51E06222E3DC9C4CD75CC575F94C9D609F
'use strict';

class CaTypeRelProcessCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeProcessCdRelList(params) {
        return this.dataService.getCaTypeProcessCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeProcessCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeProcessCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeProcessCdRelRecord(params) {
        return this.dataService.deleteCaTypeProcessCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'processDesc',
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
        return new CaTypeRelProcessCodeService(dataService);
    }
}

CaTypeRelProcessCodeService.factory.$inject = [ 'dataService' ];
export default CaTypeRelProcessCodeService;