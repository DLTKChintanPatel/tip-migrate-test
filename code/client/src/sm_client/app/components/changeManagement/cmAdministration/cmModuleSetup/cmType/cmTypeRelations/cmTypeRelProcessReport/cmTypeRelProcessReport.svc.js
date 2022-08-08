// LINT_TAG 69351849A95BDEAB354F80633D48958D9CC377CDBFBA33839D833FD92E01EA97
'use strict';

class CmTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmProcessReportList(params) {
        return this.dataService.getCmProcessReportList(params).then(result => result.data);
    }

    getCmTypeReportTypeRelList(params) {
        return this.dataService.getCmTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveCmReportTypeRelRecord(params) {
        return this.dataService.updateSaveCmReportTypeRelRecord(params).then(result => result.data);
    }

    deleteCmTypeReportTypeRelRecord(params) {
        return this.dataService.deleteCmTypeReportTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang, processReportList) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'cmRptType',
                "caption":      lang.REPORT_SETUP_TYPE,
                "lookup": {
                    dataSource: processReportList
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":    'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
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
        return new CmTypeRelReportTypeService(dataService);
    }
}

CmTypeRelReportTypeService.factory.$inject = [ 'dataService' ];

export default CmTypeRelReportTypeService;