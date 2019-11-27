// LINT_TAG FA19348782754C3D6C1D9716F4B492DE8D6905FDA5514E404544F4569FF3E660
'use strict';

class DepartmentListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'deptName',
                "caption":   lang.DEPARTMENT_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToDmViewer',
                "caption":   lang.ALLOW_DEPARTMENT_NUMBER_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS_WHEN_THE_USER_IS_NOT_LOGGED_IN
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new DepartmentListService(dataService);
    }
}

DepartmentListService.factory.$inject = [ 'dataService' ];
export default DepartmentListService;
