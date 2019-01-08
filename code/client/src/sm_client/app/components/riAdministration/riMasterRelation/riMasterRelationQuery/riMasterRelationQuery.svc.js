// LINT_TAG 6F289795B20297BD7ABB9D749446F50140071444E7D26EC61472C33AFC056CD9
'use strict';

class riMasterRelationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getSpecificCriteriaList(request){
    //     return this.dataService.getSpecificCriteriaList(request).then(result => result.data);
    // }

    static factory ( dataService ) {
        return new riMasterRelationQueryService( dataService );
    }
}

riMasterRelationQueryService.factory.$inject = [ 'dataService' ];
export default riMasterRelationQueryService;
