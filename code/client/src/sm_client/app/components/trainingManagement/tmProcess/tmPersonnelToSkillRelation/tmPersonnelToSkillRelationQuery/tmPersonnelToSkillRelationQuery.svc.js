// LINT_TAG ABA7A394D95E357280B0AA1E7649785D73C2283D06CA32377BC3CEF0622FC2D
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
