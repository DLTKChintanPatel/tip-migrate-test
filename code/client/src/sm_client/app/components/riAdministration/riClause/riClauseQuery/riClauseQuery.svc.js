// LINT_TAG 12463B599A26DD21AFD03B460849E9F110708F044752D0BF0A4183384A1881D9
'use strict';

class RiClauseQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiClauseList(params) {
        return new Promise((resolve, reject) => {
            resolve({riClauseList:[
                {clauseCode: "Fist", clauseDesc: "Description", businessUnit: "ORA", clauseMtsn: 10},
                {clauseCode: "Second", clauseDesc: "Description", businessUnit: "ORA"},
                {clauseCode: "Third", clauseDesc: "Description", businessUnit: "PRD", clauseMtsn: 5},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiClauseQueryService( dataService );
    }
}

RiClauseQueryService.factory.$inject = [ 'dataService' ];
export default RiClauseQueryService;