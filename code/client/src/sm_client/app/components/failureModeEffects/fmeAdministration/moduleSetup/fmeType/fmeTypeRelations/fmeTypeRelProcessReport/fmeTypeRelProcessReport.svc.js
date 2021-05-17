// LINT_TAG E8407C9A3C057EF8A0F0E7774B1BC54F119D57670CD6841EE39A3DD27CF33614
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