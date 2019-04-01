// LINT_TAG 957D061B69CEEEE61DF7E0B55BE11D906E500266880DC2B59F1A392C5005EAEC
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
