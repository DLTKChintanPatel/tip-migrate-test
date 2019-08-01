// LINT_TAG 1B78E22CD19990F7065F81945DEA1066C0ED9634F1BDCD18A77A3A00268E4BDC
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
