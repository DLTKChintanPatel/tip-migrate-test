// LINT_TAG A2E87B2B77D111F4EECAC8A0331F34BD5FE85D13D3BEE2327D93BA1761DEBE7D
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
