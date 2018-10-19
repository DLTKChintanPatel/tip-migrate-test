// LINT_TAG C41F89EC30164AA5EAA7E001D6C15CE4C92FC59D05401D549F577337FE6EB14A
'use strict';

class approvalGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'approvalGroup',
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
        return new approvalGroupListService( dataService );
    }
}

approvalGroupListService.factory.$inject = [ 'dataService' ];
export default approvalGroupListService;
