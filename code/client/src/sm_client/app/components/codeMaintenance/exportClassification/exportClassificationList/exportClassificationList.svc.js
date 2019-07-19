// LINT_TAG C4F83E06CA685B8C2EA51F4D2E539DEF8DBDCD1BED86BFDABC35150CCF9B114C
'use strict';

class ExportClassificationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'exportClassification',
            "caption":   lang.EXPORT_CLASSIFICATION
        },
        {
            "alignment": 'center',
            "dataField": 'exportClassificationDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ExportClassificationListService(dataService);
    }
}

ExportClassificationListService.factory.$inject = [ 'dataService' ];
export default ExportClassificationListService;
