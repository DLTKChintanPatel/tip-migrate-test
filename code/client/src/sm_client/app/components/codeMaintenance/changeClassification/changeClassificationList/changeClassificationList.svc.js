// LINT_TAG AA3EDE15DC2FF288EE14E1AF3A25260348257AE5188828CBE9539FAEDA65DB6B
'use strict';

class changeClassificationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'changeClassification',
                "caption":   lang.CHANGE_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'changeClassificationDesc',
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
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new changeClassificationListService( dataService );
    }
}

changeClassificationListService.factory.$inject = [ 'dataService' ];
export default changeClassificationListService;