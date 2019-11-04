// LINT_TAG 30F537B703CACD7113E50364F814C0BF834FB2FA77BD5238714BB86E767DBF5
'use strict';

class NonTraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveRiSubTierAssociation(params) {
        return this.dataService.saveRiSubTierAssociation(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [ {
            "alignment": 'center',
            "dataField": 'ncnumber',
            "caption":   lang.NC_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'ncStatus',
            "caption":   lang.STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'ncQtyNc',
            "caption":   lang.QUANTITY
        },
        {
            "alignment": 'center',
            "dataField": 'modLinkFrom',
            "caption":   lang.LINKED_MODULE
        },
        ];
        return columns;
    }

    static factory(dataService) {
        return new NonTraceableResultService(dataService);
    }
}

NonTraceableResultService.factory.$inject = [ 'dataService' ];
export default NonTraceableResultService;
