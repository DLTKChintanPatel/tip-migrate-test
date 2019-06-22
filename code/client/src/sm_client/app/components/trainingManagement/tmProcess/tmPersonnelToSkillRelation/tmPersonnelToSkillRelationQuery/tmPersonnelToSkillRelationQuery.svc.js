// LINT_TAG CE602D6F6B6EB3DBED59A8BBD7D18F1719879A3D29FD9CC02CF5876EDB70F2AC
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
