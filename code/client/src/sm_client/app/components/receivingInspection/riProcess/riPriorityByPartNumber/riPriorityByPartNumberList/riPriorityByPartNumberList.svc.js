// LINT_TAG CCEE5D59F76661FE283A24A075BCC519E8F22856D1648D03E28CA7FCE2364177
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
