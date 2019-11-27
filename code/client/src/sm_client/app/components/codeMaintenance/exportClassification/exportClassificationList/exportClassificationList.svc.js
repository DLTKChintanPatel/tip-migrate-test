// LINT_TAG BF5B9F0FA000F41E41C327E8C41BBB7C11E7F2156C2783B003262D71E1DDFE9B
'use strict';

class ExportClassificationListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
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
        return new ExportClassificationListService(dataService);
    }
}

ExportClassificationListService.factory.$inject = [ 'dataService' ];
export default ExportClassificationListService;
