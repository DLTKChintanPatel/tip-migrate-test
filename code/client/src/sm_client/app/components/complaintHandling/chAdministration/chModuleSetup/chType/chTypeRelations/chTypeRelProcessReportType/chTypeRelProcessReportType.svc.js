// LINT_TAG E8CA441C93D651CEE18D098BEB03FD2CBF1E296593503319A9E5F7C0EE195CA1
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