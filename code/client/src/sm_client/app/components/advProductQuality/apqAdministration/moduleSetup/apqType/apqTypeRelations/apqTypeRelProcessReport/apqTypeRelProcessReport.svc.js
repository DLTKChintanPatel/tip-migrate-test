// LINT_TAG FD49FCD66FDBAE923B070ADD9AC3EA38214435BFEA4E1830D94156DCBE14CB61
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
        return new ApqTypeRelReportTypeService(dataService);
    }
}

ApqTypeRelReportTypeService.factory.$inject = [ 'dataService' ];

export default ApqTypeRelReportTypeService;