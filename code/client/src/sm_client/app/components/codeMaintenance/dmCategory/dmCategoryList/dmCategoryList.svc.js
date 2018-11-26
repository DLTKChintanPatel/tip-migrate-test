// LINT_TAG C26DAC9DE07799006F2D5D50D96F0FA374E8AC66752A43FE040DB6781C9AECEA
'use strict';

class dmCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'dmCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'dmCategoryDesc',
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
        return new dmCategoryListService( dataService );
    }
}

dmCategoryListService.factory.$inject = [ 'dataService' ];
export default dmCategoryListService;
