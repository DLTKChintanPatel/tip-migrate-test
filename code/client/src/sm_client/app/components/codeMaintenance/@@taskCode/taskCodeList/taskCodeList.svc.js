// LINT_TAG BDD38A9770E46B7AE9AFB3C8066A23897F9AE8FC5D37034211845FF56A67C765
'use strict';

class TaskCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.TASK_CODE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'deptCode',
                caption: lang.TASK_CODE_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptName',
                caption: lang.TASK_CODE_NAME
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'appliesToDmViewer',
                caption: lang.ALLOW_TASK_CODE_NUMBER_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS_WHEN_THE_USER_IS_NOT_LOGGED_IN
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new TaskCodeListService(dataService);
    }
}

TaskCodeListService.factory.$inject = ['dataService'];
export default TaskCodeListService;
