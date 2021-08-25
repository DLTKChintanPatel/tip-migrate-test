// LINT_TAG B702EFECEBD82AE4B8ABFBECFD78C9D3381DD5DF78812F9A072A9C83C7DEE7E4
'use strict';

class FmeTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getFmeTypeCaTypeRelList(params) {
        return this.dataService.getFmeTypeCaTypeRelList(params).then(result => result.data);
    }

    updateSaveFmeCaTypeRelRecord(params) {
        return this.dataService.updateSaveFmeCaTypeRelRecord(params).then(result => result.data);
    }

    deleteFmeTypeCaTypeRelRecord(params) {
        return this.dataService.deleteFmeTypeCaTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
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
        return new FmeTypeRelReportTypeService(dataService);
    }
}

FmeTypeRelReportTypeService.factory.$inject = [ 'dataService' ];

export default FmeTypeRelReportTypeService;