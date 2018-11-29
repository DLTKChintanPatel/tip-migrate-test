// LINT_TAG 90931C02B68890AB126505B95DF709A18F45B7DB35FEA0C35AB93E885008A56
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