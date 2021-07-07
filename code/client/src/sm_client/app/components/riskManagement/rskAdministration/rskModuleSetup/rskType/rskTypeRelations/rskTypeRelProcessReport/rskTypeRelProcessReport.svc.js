// LINT_TAG AE1A6E0C7BB4EF157C030EFAD03B4ADD3DB3B30607B10F16BDCFA088ED58CA07
'use strict';

class RskTypeRelProcessReportService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeRelProcessReportList (params) {
        return this.dataService.getRskTypeRelProcessReportList (params).then(result => result.data);
    }

    updateSaveRskTypeProcessCdRelRecord(params) {
        return this.dataService.updateSaveRskTypeProcessCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypeProcessCdRelRecord(params) {
        return this.dataService.deleteRskTypeProcessCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'reportSetupType',
                caption: lang.REPORT_SETUP_TYPE
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date'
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