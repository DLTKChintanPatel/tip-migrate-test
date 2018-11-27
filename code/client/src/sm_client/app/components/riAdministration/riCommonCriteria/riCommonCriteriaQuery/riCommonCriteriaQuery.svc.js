// LINT_TAG C8006B86D32273AE529CFB1ED3E023E4E8A45C7A8165D7F778ACDBA52AB381EF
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
