// LINT_TAG 5C4B51EDFC60012AC341FCA1751FB42A43BED73CCA2A407D7A9E28EA3401A80B
'use strict';

class DepartmentListService {
    constructor(dataService) {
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
                caption: lang.DEPARTMENT_NAME
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'appliesToDmViewer',
                caption: lang.ALLOW_DEPARTMENT_NUMBER_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS_WHEN_THE_USER_IS_NOT_LOGGED_IN
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new DepartmentListService(dataService);
    }
}

DepartmentListService.factory.$inject = ['dataService'];
export default DepartmentListService;
