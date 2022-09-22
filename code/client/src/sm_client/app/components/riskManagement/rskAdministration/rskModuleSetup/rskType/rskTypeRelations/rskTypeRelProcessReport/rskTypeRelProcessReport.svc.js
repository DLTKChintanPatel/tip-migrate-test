// LINT_TAG BD7EAD8133AEE67570D2B7C04F1700EDCE1FCD25230D5F164A0AC9FEB5893DD4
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

    getGridColumns(lang, processReportTypes) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'reportSetupType',
                "caption":   lang.REPORT_SETUP_TYPE,
                "lookup":    {
                    "dataSource": processReportTypes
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
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "format":       'MM/dd/yyyy HH:mm:ss',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "allowEditing": false,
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
        return new RskTypeRelProcessReportService(dataService);
    }
}

RskTypeRelProcessReportService.factory.$inject = [ 'dataService' ];
export default RskTypeRelProcessReportService;