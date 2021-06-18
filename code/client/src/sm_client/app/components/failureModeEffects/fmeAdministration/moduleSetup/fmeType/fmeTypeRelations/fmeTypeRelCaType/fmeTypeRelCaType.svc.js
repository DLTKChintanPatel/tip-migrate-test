// LINT_TAG 24BC1A5754293409915069238FD185671F591DA19EA4C4FC8A2D255F49AC2B99
'use strict';

class FmeTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getFmeTypeCaTypeRelList(params) {
        return this.dataService.getFmeTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveFmeCaTypeRelRecord(params) {
        return this.dataService.updateSaveFmeReportTypeRelRecord(params).then(result => result.data);
    }

    deleteFmeTypeCaTypeRelRecord(params) {
        return this.dataService.deleteFmeTypeReportTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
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