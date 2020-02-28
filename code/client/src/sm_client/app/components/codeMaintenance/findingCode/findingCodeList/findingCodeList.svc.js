// LINT_TAG 8172E527FA934581052C18B572503D77613BB7F8CB65BB25949536A102AEC2C7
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
