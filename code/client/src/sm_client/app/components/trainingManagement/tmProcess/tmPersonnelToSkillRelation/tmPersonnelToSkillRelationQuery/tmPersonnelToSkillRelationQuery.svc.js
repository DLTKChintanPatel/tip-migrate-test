// LINT_TAG 5A38E3E05BDC9CEA0CFFEC79AA1B8435707BD5FB9677F13B0C2384550CC2D04F
'use strict';

class tmPersonnelToSkillRelationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPersonnelToSkillRelQueryResult(request){
        return this.dataService.getPersonnelToSkillRelQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new tmPersonnelToSkillRelationQueryService( dataService );
    }
}

tmPersonnelToSkillRelationQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelToSkillRelationQueryService;
