// LINT_TAG A3A74F683AF29CF4C2D672A884AA49485CBD8F5298DE51D6FF1AD1E864BCFB25
'use strict';

class RiPriorityByPoLineNumberListService {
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
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poLineNumber',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'clearDate',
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
        return new RiPriorityByPoLineNumberListService(dataService);
    }
}

RiPriorityByPoLineNumberListService.factory.$inject = ['dataService'];
export default RiPriorityByPoLineNumberListService;
