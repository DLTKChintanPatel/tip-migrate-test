// LINT_TAG E6FC7E24FD56618002A2EB5F52DD7A94121430B7B63021CB199007A157D377B2
'use strict';

class RiPriorityByPoLineNumberQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityByPoLineNumberList(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByPoLineNumberList:[
                {poNumber:"sdfsfd", businessUnit: "ORA"},
                {poNumber:"ABCD", businessUnit: "PRD"},
                {poNumber:"EFGH", businessUnit: "ORA"},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiPriorityByPoLineNumberQueryService( dataService );
    }
}

RiPriorityByPoLineNumberQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberQueryService;