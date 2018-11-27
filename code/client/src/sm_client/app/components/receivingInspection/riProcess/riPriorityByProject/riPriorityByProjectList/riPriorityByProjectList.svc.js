// LINT_TAG 2579DFFB32790DAD74ACE2C34D8F6643D46CCEF960F0DC5B27C3C0EC2C75ECD
'use strict';

class RiPriorityByProjectListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'priority',
                caption: lang.PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'datePrioriyEnds',
                caption: lang.DATE_PRIORITY_ENDS
            },
            {
                alignment: 'center',
                dataField: 'dateAddedToSystem',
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
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revisedByName',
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
