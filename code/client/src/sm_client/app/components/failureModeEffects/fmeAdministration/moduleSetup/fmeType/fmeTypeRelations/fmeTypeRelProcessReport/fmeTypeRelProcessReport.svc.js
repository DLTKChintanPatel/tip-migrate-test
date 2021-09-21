// LINT_TAG BFFB7500FB85EAF7F69E8EFC2AA70A5FDC98BACC27DB463EBEAB78D8BB8847FB
'use strict';

class FmeTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeProcessReportList(params) {
        return this.dataService.getFmeProcessReportList(params).then(result => result.data);
    }

    getFmeTypeReportTypeRelList(params) {
        return this.dataService.getFmeTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveFmeReportTypeRelRecord(params) {
        return this.dataService.updateSaveFmeReportTypeRelRecord(params).then(result => result.data);
    }

    deleteFmeTypeReportTypeRelRecord(params) {
        return this.dataService.deleteFmeTypeReportTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fmeRptType',
                "caption":   lang.REPORT_SETUP_TYPE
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
