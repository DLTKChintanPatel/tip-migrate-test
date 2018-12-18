// LINT_TAG 9DCFF0C678D500F191D998805DB79590F014BD630B9F21C8EAAC344156E5F106
'use strict';

class NonTraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'riNcsn',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.LINKED_MODULE
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new NonTraceableResultService(dataService);
    }
}

NonTraceableResultService.factory.$inject = ['dataService'];
export default NonTraceableResultService;
