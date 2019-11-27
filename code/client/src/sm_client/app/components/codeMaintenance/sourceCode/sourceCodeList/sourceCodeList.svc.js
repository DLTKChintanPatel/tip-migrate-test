// LINT_TAG 1234DD8B9DEAD9A2648FB83E81D6086AB79A77CBD6ECEFA81427F0AADE31EEF5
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
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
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
