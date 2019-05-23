// LINT_TAG 24AE6581A486306F546B1A5EE58763776808FA26A0CB8F3EDE7087E61D53EC4A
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