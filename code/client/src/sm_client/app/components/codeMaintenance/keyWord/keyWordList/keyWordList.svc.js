// LINT_TAG D0EFCB722A3F70D6CEEB48D15FD399B3F98EEF08BDC1563020F38DD8ED68C4B5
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
                caption: lang.APPROVAL_GROUP
            },
            {            
                alignment: 'center',
                dataField: 'groupName',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'forceLoginidUse',
                caption: lang.FORCE_LOGIN_ID_FOR_APPROVAL_GROUP,
                dataType: 'boolean',
                width: 260,
                calculateCellValue: function (data) {
                    let cellvalue = (data.forceLoginidUse == 'T' || data.forceLoginidUse == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'sendReminderEmail',
                caption: lang.SEND_REMINDER_TO_LAST_ACTION,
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
