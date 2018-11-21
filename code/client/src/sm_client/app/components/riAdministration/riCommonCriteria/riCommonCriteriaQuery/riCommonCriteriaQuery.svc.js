// LINT_TAG F9270D4B6F4F337905860F8C83BA2A6940CBA52E41C3BAB3A6511C61C5A61499
'use strict';

class riCommonCriteriaQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCommonCriteriaList(request){
        return this.dataService.getRiCommonCriteriaList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riCommonCriteriaQueryService( dataService );
    }
}

riCommonCriteriaQueryService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaQueryService;
