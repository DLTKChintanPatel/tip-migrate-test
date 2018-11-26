// LINT_TAG 22B221754459430E186E69F9BADEB0E2A76C690F1DBC68CBAC3B972B667F79A6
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
