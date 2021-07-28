// LINT_TAG AE1A6E0C7BB4EF157C030EFAD03B4ADD3DB3B30607B10F16BDCFA088ED58CA07
'use strict';

class RskTypeRelProcessReportService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskProcessReportList(params) {
        return this.dataService.getRskProcessReportList(params).then(result => result.data);
    }


    getRskTypeRelProcessReportList (params) {
        return this.dataService.getRskTypeRelProcessReportList (params).then(result => result.data);
    }

    updateSaveRskTypeRelProcessReportRecord(params) {
        return this.dataService.updateSaveRskTypeRelProcessReportRecord(params).then(result => result.data);
    }

    deleteRskTypeRelProcessReportType(params) {
        return this.dataService.deleteRskTypeRelProcessReportType(params).then(result => result.data);
    }

    getGridColumns(lang,processRepeortTypes) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'reportSetupType',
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
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelProcessReportService(dataService);
    }
}

RskTypeRelProcessReportService.factory.$inject = ['dataService'];
export default RskTypeRelProcessReportService;