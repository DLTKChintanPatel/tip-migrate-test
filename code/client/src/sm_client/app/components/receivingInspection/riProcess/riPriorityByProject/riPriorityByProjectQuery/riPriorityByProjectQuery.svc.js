// LINT_TAG 69747D317811B09F35CDA570DF5F852B04510B99CF0E14329596E2CC87F89683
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