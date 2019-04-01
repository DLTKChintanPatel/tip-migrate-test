// LINT_TAG 55E8BFFBF4B87D2F1254F173E43A7E2F78E3D9F508387DAD496E1728C059F8FD
'use strict';

class RiPriorityByProjectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'inspPriority',
                caption: lang.PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'clearDateText',
                caption: lang.DATE_PRIORITY_ENDS
            },
            {
                alignment: 'center',
                dataField: 'dateAdded',
                dataType : 'date',
                caption: lang.DATE_ADDED_TO_SYSTEM
            },
            {
                alignment: 'center',
                dataField: 'addedBy',
                caption: lang.ADDED_BY
            },
            {
                alignment: 'center',
                dataField: 'addedByName',
                caption: lang.ADDED_BY_NAME
            },
            {
                alignment: 'center',
                dataField: 'editDate',
                dataType : 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'editBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'editByName',
                caption: lang.REVISED_BY_NAME
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RiPriorityByProjectListService(dataService);
    }
}

RiPriorityByProjectListService.factory.$inject = ['dataService'];
export default RiPriorityByProjectListService;
