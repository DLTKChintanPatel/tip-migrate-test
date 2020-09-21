// LINT_TAG 5C805977BDB704E76BA30F6F3B4D4F89A5E85B8C15BBF69AD9FAD2E43B0D0E5D
'use strict';

class ApqTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getApqReportTypeList(params) {
        return this.dataService.getApqReportTypeList(params).then(result => result.data);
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