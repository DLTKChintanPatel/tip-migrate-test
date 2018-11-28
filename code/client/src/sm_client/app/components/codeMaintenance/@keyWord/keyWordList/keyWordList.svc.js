// LINT_TAG A3FF1B158A4B62D52E4AD06CFAAA96484DCE005BA5FD38C87E903B3DC78B3C2D
'use strict';

class keyWordListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'keyWord',
                caption: lang.KEYWORD
            },
            {            
                alignment: 'center',
                dataField: 'allowKeywordQueryDropdown',
                caption: lang.KEYWORD,
                dataType: 'boolean',
                width: 260,
                calculateCellValue: function (data) {
                    let cellvalue = (data.forceLoginidUse == 'T' || data.forceLoginidUse == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToModuleOrScreen',
                caption: lang.APPLIES_TO_MODULE_OR_SCREEN,
                width: 278,
                calculateCellValue: function (data) {
                    let cellvalue = (data.sendReminderEmail == 'T' || data.sendReminderEmail == true)? true: false;
                    return cellvalue;
                }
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
        return new keyWordListService( dataService );
    }
}

keyWordListService.factory.$inject = [ 'dataService' ];
export default keyWordListService;
