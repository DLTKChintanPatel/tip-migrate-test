// LINT_TAG D804454C23A860D3757633A420607A918746A46E2B520F0A7C8B900F0FCE2FD
'use strict';

class riSpecificCriteriaQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiSpecificCriteriaList(request){
        return this.dataService.riSpecificCriteriaQuery(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riSpecificCriteriaQueryService( dataService );
    }
}

riSpecificCriteriaQueryService.factory.$inject = [ 'dataService' ];
export default riSpecificCriteriaQueryService;
