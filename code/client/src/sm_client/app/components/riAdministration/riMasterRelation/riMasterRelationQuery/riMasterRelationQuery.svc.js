// LINT_TAG 883E75C4052501EF24C5ECC25B6844F9DDA690B14195FDD630286B4396DFCF53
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
