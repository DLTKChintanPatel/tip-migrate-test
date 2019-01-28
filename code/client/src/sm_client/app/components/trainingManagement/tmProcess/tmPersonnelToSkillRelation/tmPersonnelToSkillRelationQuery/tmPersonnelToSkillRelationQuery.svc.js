// LINT_TAG 69C70F6D883C821AB38A9224CF3853543FCE8899EE31FC30B3D435EEAB949F41
'use strict';

class tmPersonnelToSkillRelationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getPersonnelToSkillRelationQueryResult(request){
        return this.dataService.getPersonnelToSkillRelationQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new tmPersonnelToSkillRelationQueryService( dataService );
    }
}

tmPersonnelToSkillRelationQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelToSkillRelationQueryService;
