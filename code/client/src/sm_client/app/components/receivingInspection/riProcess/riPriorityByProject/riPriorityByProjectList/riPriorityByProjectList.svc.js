// LINT_TAG 95D9931CE5E7FE9C90B1CB99EF03FD2654E0CB216E1144A64C1FC348E99F36C8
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
