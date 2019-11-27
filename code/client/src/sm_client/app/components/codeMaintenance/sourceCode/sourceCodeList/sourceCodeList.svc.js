// LINT_TAG 8354F9D69591C80A4BFCC97A6ED9D2AE860603030390F8D0913BA492F93B6FAB
'use strict';

class SourceCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'sourceCode',
                "caption":   lang.SOURCE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'sourceDesc',
                "caption":   lang.DESCRIPTION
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
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new SourceCodeListService(dataService);
    }
}

SourceCodeListService.factory.$inject = [ 'dataService' ];
export default SourceCodeListService;
