// LINT_TAG 47612186BEDD3737310DC290853E5C1DA9AFC52D7F80889528365633DD689E68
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
