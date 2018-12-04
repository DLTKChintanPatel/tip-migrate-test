// LINT_TAG FE639913592E67153380EA7D8CFDFB066E1D27D41F887288C735BF3721484707
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID_APPROVAL_GROUP,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'dmProgramToLoginPk',
                "caption":      lang.ASSIGNMENT_ORDER,
            },
			{
                "alignment":    'center',
                "dataField":    'lastname' ? 'lastname' : null,
                "caption":      lang.APPROVAL,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.NOTIFICATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmDepartmentToApprovalRelationFormViewService(dataService);
    }
}


dmDepartmentToApprovalRelationFormViewService.factory.$inject = ['dataService'];
export default dmDepartmentToApprovalRelationFormViewService;