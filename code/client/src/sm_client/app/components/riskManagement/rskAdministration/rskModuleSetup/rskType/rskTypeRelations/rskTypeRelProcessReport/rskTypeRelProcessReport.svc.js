// LINT_TAG AE1A6E0C7BB4EF157C030EFAD03B4ADD3DB3B30607B10F16BDCFA088ED58CA07
'use strict';

class RskTypeRelProcessReportService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeProcessCdRelList(params) {
        return this.dataService.getRskTypeProcessCdRelList(params).then(result => result.data);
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
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            },
            {
                alignment: 'center',
                dataField: 'processDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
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