// LINT_TAG A478457FD9C56ADDA03CC5858737592B19EABC565990DA7798F9285A3069B28C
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
        return new FmeTypeRelReportTypeService(dataService);
    }
}

FmeTypeRelReportTypeService.factory.$inject = [ 'dataService' ];

export default FmeTypeRelReportTypeService;
