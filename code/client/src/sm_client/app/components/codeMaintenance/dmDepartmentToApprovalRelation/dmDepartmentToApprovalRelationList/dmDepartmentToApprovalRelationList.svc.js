// LINT_TAG 77BEF803AAF31EF5BCA17DCE6E3C32E941FBC53EEA01103A133D4190D5C4FFBC
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'deptCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptName',
                caption: lang.DEPARTMENT_NAME,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new dmDepartmentToApprovalRelationListService(dataService);
    }
}

dmDepartmentToApprovalRelationListService.factory.$inject = ['dataService'];
export default dmDepartmentToApprovalRelationListService;