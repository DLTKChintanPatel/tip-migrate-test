// LINT_TAG ABA7A394D95E357280B0AA1E7649785D73C2283D06CA32377BC3CEF0622FC2D
'use strict';

class tmSkillLevelQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTmSkillLevelQueryResult(request){
        return this.dataService.getTmSkillLevelQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new tmSkillLevelQueryService( dataService );
    }
}

tmSkillLevelQueryService.factory.$inject = [ 'dataService' ];
export default tmSkillLevelQueryService;
