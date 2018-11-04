// LINT_TAG F9307FD50A521881A7451E6BE41180204B602AEDC5CB5B9683F943BFBDDA56BF
'use strict';

class NonTraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'unknown',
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
