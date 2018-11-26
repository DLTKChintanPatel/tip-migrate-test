// LINT_TAG 21CC653CD110CDC955D6B8AA2BA0B4A62A81908C8986E225A1EB889062F6ADAE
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