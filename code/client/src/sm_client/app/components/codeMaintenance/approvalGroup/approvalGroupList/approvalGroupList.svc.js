// LINT_TAG B182086C7CCFA4F79E14FFA0AFEA0A638D207F7E4FBFE79F51C53A603CB99C0F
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
