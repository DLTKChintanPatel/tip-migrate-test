<<<<<<< .mine
// LINT_TAG C26DAC9DE07799006F2D5D50D96F0FA374E8AC66752A43FE040DB6781C9AECEA
=======
// LINT_TAG 44F07948F1E461EB564B5E25CFD37115D12BB568696237C4FDC0F8B3B1899B97
>>>>>>> .theirs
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
