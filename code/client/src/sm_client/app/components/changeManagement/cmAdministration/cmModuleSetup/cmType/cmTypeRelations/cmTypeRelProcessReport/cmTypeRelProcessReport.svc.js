// LINT_TAG 63D269C880376912AEE22C15B967C3525A91FA7DADE675928F8406DA877FE515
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