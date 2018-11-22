// LINT_TAG 81B1FF223F7EB39DB83A916156B7D28FD3410F50809B545DDBB114F9E6AF9B7
'use strict';

class RiPriorityByPartNumberListService {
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
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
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
                dataField: 'dateModified',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },

        ]
        return columns;
    }

    static factory(dataService) {
        return new RiPriorityByPartNumberListService(dataService);
    }
}

RiPriorityByPartNumberListService.factory.$inject = ['dataService'];
export default RiPriorityByPartNumberListService;
