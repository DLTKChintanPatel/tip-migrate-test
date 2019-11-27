// LINT_TAG 11619D0D19C0E2C5873FE636CF4F5F00E0CCB99486DE6E1AED674ED16B70E1B5
'use strict';

class caHumanFactoryCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'humanFactorCategory',
                "caption":   lang.HUMAN_FACTORY_CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'humanFactorCategoryDesc',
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

    static factory ( dataService ) {
        return new caHumanFactoryCategoryListService( dataService );
    }
}

caHumanFactoryCategoryListService.factory.$inject = [ 'dataService' ];
export default caHumanFactoryCategoryListService;
