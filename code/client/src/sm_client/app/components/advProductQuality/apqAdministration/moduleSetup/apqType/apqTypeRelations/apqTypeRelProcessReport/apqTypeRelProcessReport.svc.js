// LINT_TAG 63D269C880376912AEE22C15B967C3525A91FA7DADE675928F8406DA877FE515
'use strict';

class ApqTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqProcessReportList(params) {
        return this.dataService.getApqProcessReportList(params).then(result => result.data);
    }

    getApqTypeReportTypeRelList(params) {
        return this.dataService.getApqTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveApqReportTypeRelRecord(params) {
        return this.dataService.updateSaveApqReportTypeRelRecord(params).then(result => result.data);
    }

    deleteApqTypeReportTypeRelRecord(params) {
        return this.dataService.deleteApqTypeReportTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'apqRptType',
                "caption":   lang.REPORT_SETUP_TYPE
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
        return new ApqTypeRelReportTypeService(dataService);
    }
}

ApqTypeRelReportTypeService.factory.$inject = [ 'dataService' ];

export default ApqTypeRelReportTypeService;