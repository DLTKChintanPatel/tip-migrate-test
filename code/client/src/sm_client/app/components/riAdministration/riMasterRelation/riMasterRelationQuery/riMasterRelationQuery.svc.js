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
