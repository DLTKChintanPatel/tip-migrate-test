// LINT_TAG 1538D21D74728C664612B1C647ECA3F139BEBDFCE30A4DDFD663F0F6CDAD298E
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
