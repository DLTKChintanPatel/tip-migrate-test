// LINT_TAG 74B0B61ED607E3B42334A6141A9D987B9B90B1A9271E1249BC5DBC618CC77A6
'use strict';

class caHumanFactoryCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'humanFactorCategory',
                caption: lang.HUMAN_FACTORY_CATEGORY
            },
            {            
                alignment: 'center',
                dataField: 'humanFactorCategoryDesc',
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
    
    static factory ( dataService ) {
        return new caHumanFactoryCategoryListService( dataService );
    }
}

caHumanFactoryCategoryListService.factory.$inject = [ 'dataService' ];
export default caHumanFactoryCategoryListService;
