// LINT_TAG 2FF22FD79DC1C525BAA4925E47783DCC448C2F91411A84ADC86DE324F5F1A14D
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