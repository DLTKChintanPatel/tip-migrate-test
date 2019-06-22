// LINT_TAG 68A8E90146BFB0C1F0A89C1AD3FF9E8EAF7CF8453BC9712AA9F05EE8B24D02AD
'use strict';

class SourceCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'sourceCode',
                caption: lang.SOURCE_CODE
            },
            {
                alignment: 'center',
                dataField: 'sourceDesc',
                caption: lang.DESCRIPTION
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
        return new SourceCodeListService(dataService);
    }
}

SourceCodeListService.factory.$inject = ['dataService'];
export default SourceCodeListService;
