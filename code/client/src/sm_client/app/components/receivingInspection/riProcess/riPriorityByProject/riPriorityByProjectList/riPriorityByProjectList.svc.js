// LINT_TAG D186E4E2EB0D3453CF6B5F42B5A1B050772A0C057A3D592268ABFA92BA43A1BC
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
