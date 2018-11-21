// LINT_TAG 1156F91A515AE5BF9A62213B5964E88BFEADBE631660A6B62EA801F893F7AC5B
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
