// LINT_TAG E73322CEC2467BA2D621FE4248228754AA4F06B69C652EBB6B2C23B22C113369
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
                alignment:    'center',
                dataField:    'whoModified' ? 'whoModified' : null,
                caption:      lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment:    'center',
                dataField:    'dateModified' ? 'dateModified' : null,
                caption:      lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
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
