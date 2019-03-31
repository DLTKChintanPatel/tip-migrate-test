// LINT_TAG A91E1767270BBF9EF73C921395771919E26046A5B6BB3817810C8B0B891DFE88
'use strict';

class NonTraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'ncnumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'ncQtyNc',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'modLinkFrom',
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
