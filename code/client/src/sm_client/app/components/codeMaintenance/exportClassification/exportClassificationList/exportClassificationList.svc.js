// LINT_TAG 382D4F192D9B55BBC2117270F59AF557D2BB8CDA8F4A3D3F5610CD522D9908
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
