// LINT_TAG 9C44B22F5276A2C4EBE6303BBE838018803D65641374C3774A59B5E6AFE4B4F7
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