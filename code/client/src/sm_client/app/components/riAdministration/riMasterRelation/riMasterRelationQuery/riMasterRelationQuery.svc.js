// LINT_TAG ABA7A394D95E357280B0AA1E7649785D73C2283D06CA32377BC3CEF0622FC2D
'use strict';

class riMasterRelationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiMasterRelationQueryResult(request){
        return this.dataService.getRiMasterRelationQueryResult(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new riMasterRelationQueryService( dataService );
    }
}

riMasterRelationQueryService.factory.$inject = [ 'dataService' ];
export default riMasterRelationQueryService;
