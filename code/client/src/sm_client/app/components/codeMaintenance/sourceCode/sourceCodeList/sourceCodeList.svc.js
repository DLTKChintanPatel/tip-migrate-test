// LINT_TAG 2284E345F61C2DDE899DDF893F6633592B2152305EFAF64A1C8E5DD3ACED24C0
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
