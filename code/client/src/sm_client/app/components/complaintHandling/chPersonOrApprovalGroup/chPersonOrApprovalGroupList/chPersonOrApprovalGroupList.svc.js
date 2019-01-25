// LINT_TAG FFABAC697AB724A023DF0368D486FD65538E14152256DD728513489281B3F92B
'use strict';

class ChPersonOrApprovalGroupListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPersonListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            },
            {            
                alignment: 'center',
                dataField: 'lastname',
                caption: lang.LAST_NAME
            },
            {            
                alignment: 'center',
                dataField: 'firstname',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'deptCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptName',
                caption: lang.DEPARTMENT_NAME
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'phone',
                caption: lang.PHONE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    getApprovalGroupListGridColumns(lang) {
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
                dataField: 'loginid',
                caption: lang.CH_ESCALATION_EMAIL_USER
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;

    }

    static factory(dataService) {
        return new ChPersonOrApprovalGroupListService(dataService);
    }
}

ChPersonOrApprovalGroupListService.factory.$inject = ['dataService'];
export default ChPersonOrApprovalGroupListService;
