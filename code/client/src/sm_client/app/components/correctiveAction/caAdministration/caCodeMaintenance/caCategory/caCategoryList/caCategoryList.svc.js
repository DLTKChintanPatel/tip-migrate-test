// LINT_TAG 7251ED3BEE0000E761D4E6844BC9960E962C0B41B97F47F3E6DA54065BFA9F70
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
                caption: lang.CA_CATEGORY_CODE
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
