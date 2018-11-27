// LINT_TAG 89D0428C8EC4223B82F6292570F69C69883C609842EFCC166864D77915D66930
'use strict';

class RiPriorityByProjectQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityByProjectList(params) {
        return new Promise((resolve, reject) => {
            resolve({riPriorityByProjectList:[
                {project:"sdfsfd", businessUnit: "ORA"},
                {project:"ABCD", businessUnit: "ORA"},
                {project:"EFGH", businessUnit: "PRD"},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiPriorityByProjectQueryService( dataService );
    }
}

RiPriorityByProjectQueryService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectQueryService;