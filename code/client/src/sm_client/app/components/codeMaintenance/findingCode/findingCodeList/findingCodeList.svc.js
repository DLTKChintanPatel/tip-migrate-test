// LINT_TAG 2AE17762975330E6A7C94C251515D1CA1E7672F03EC4CE78DE8C11A3D967020F
'use strict';

class FindingCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'findingCode',
                caption: lang.FINDING_CODE
            },
            {
                alignment: 'center',
                dataField: 'findingCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'isReplacementFinding',
                caption: lang.REPLACEMENT_FINDING
            },
            {
                alignment: 'center',
                dataField: 'isDfltReplacementFinding',
                caption: lang.DEFAULT_MANDATORY_REPLACEMENT
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new FindingCodeListService(dataService);
    }
}

FindingCodeListService.factory.$inject = ['dataService'];
export default FindingCodeListService;
