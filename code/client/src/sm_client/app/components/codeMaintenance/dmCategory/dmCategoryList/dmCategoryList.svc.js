// LINT_TAG E97AC2034E098638F304C7FB528C262B0C848CD9CA5A3FA1E2E72EA1A4171952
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
