// LINT_TAG E4FAD613D9D3B6FEECF852FAB8F5207945D53ACB65F9A18E81F8525FA05D18A4
'use strict';

class RskProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRskTaskPlanList( params ) {
        return this.dataService.getRskTaskPlanList( params ).then( result => result.data );
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new RskProcessingService( dataService );
    }
}

RskProcessingService.factory.$inject = [ 'dataService' ];
export default RskProcessingService;
