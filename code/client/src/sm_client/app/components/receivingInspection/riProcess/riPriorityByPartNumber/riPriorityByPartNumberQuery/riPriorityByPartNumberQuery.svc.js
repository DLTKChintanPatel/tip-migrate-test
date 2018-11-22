// LINT_TAG 376E20C4717472F39EA4E75B8531112F4CADDE6FF2E7C7D1201380EFD1BC30EA
'use strict';

class RiPriorityByPartNumberQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityByPartNumberList(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByPartNumberList:[
                {partNumber:"sdfsfd", businessUnit: "ORA"},
                {partNumber:"ABCD", businessUnit: "ORA"},
                {partNumber:"EFGH", businessUnit: "ORA"},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiPriorityByPartNumberQueryService( dataService );
    }
}

RiPriorityByPartNumberQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberQueryService;