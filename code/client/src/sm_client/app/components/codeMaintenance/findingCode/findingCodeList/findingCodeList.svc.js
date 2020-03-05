// LINT_TAG 9A329632D4655B2EDBC55ACC08CE44C9D26A968EFC6F3D8E6535A693FEF39960
'use strict';

class FindingCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'findingCode',
                "caption":   lang.FINDING_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'findingCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'isReplacementFinding',
                "caption":            lang.REPLACEMENT_FINDING,
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isReplacementFinding === 'T'
            },
            {
                "alignment":          'center',
                "dataField":          'isDfltReplacementFinding',
                "caption":            lang.DEFAULT_MANDATORY_REPLACEMENT,
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isDfltReplacementFinding === 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new FindingCodeListService(dataService);
    }
}

FindingCodeListService.factory.$inject = [ 'dataService' ];
export default FindingCodeListService;
