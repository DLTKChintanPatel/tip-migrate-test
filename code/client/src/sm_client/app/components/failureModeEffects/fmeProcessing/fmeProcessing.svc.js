// LINT_TAG 23CC19B4E41B8A214DBE9247F21D1F606FBA99E12D656F0F2B6A1234D9461825
'use strict';

class FmeProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFmeTaskPlanList( params ) {
        return this.dataService.getFmeTaskPlanList( params ).then( result => result.data );
    }

    validateAssignToData ( request ) {
        return this.dataService.validateAssignToData( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new FmeProcessingService( dataService );
    }
}

FmeProcessingService.factory.$inject = [ 'dataService' ];
export default FmeProcessingService;
