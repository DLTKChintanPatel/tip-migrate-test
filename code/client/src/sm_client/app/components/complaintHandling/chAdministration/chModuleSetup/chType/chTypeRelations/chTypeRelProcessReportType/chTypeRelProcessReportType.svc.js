// LINT_TAG 2C09D8112FDD173AD40B70D2E6C518DEE81F634208AEA9891587C1E0B6B6125D
'use strict';

class ChTypeRelProcessReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChProcessReportList(params) {
        return this.dataService.getChProcessReportList(params).then(result => result.data);
    }

    getChTypeToProcessReportTypeList(params) {
        return this.dataService.getChTypeToProcessReportTypeList(params).then(result => result.data);
    }

    saveUpdateChTypeToProcessReportType(params) {
        return this.dataService.saveUpdateChTypeToProcessReportType(params).then(result => result.data);
    }

    deleteChTypeToProcessReportType(params) {
        return this.dataService.deleteChTypeToProcessReportType(params).then(result => result.data);
    }

    getGridColumns(lang, processRepeortTypes) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'chRptType',
                "caption":   lang.REPORT_SETUP_TYPE,
                "lookup":    {
                    "dataSource": processRepeortTypes
                }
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
        return new ChTypeRelProcessReportTypeService(dataService);
    }
}

ChTypeRelProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default ChTypeRelProcessReportTypeService;