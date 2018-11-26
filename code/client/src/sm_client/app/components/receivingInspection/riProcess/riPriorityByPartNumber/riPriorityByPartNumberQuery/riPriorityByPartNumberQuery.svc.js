// LINT_TAG D1A420B0D8E98EE0090C702C7953DA95688987FA2460CAC288E12C1223291C38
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