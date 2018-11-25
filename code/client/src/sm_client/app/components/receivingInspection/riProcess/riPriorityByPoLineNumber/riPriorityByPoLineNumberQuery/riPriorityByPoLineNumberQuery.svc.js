// LINT_TAG 8669711B63046F75B9F8759626F918BFF0DF38FFE5CD17CB02C38054D4B65692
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