// LINT_TAG 2387694234FA7F7D11807E8261709D9EF7BBD3F23A10BC4E8D681C8BBCF384A5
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
        return new ChTypeRelProcessReportTypeService(dataService);
    }
}

ChTypeRelProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default ChTypeRelProcessReportTypeService;