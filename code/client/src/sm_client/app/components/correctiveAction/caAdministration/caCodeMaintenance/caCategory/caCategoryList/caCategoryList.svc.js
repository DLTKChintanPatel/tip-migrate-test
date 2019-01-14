// LINT_TAG 74B0B61ED607E3B42334A6141A9D987B9B90B1A9271E1249BC5DBC618CC77A6
'use strict';

class caCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'caCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'caCategoryDesc',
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
        return new caCategoryListService( dataService );
    }
}

caCategoryListService.factory.$inject = [ 'dataService' ];
export default caCategoryListService;
