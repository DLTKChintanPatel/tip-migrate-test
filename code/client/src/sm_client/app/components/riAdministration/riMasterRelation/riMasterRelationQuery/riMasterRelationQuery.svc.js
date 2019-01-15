// LINT_TAG DA59BC79C7C59ECEEBF6E1678A818D4726F2855F43665F1A7F6DC2656F039B5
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
