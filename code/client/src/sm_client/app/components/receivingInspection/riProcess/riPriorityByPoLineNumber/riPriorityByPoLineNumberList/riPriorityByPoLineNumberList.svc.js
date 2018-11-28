// LINT_TAG 296C4D5F01D47F07909E32AD6135C2AF8705DB0AE6056EAD540FC02F94B9659A
'use strict';

class RiPriorityByPoLineNumberListService {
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
        return new RiPriorityByPoLineNumberListService(dataService);
    }
}

RiPriorityByPoLineNumberListService.factory.$inject = ['dataService'];
export default RiPriorityByPoLineNumberListService;
