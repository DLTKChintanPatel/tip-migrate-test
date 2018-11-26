// LINT_TAG 16B2BEF3C54EC3B4B2CC6364874EF60BC0DBF206404ABFCB1A991DCB0DA88281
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