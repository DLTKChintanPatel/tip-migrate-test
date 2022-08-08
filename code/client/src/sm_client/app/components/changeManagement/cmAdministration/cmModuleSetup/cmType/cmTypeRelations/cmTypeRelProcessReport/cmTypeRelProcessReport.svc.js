// LINT_TAG 8CF14114CD2E7AD7457E8DD74F1BBD3321B5447B9270F57746D39F76DFF3AA6A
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
                "alignment": 'center',
                "dataField": 'cmRptType',
                "caption":   lang.REPORT_SETUP_TYPE,
                "lookup":    {
                    "dataSource": processReportList
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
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