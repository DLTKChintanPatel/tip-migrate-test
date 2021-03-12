// LINT_TAG 84D1AF6BB6BE92E2F51AD27FFCF495FE3DA8FF82A22661CDF5E5D3095A3557E2
'use strict';

class FmeProcessingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFmeTaskPlanList( params ) {
        return this.dataService.getFmeTaskPlanList( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new FmeProcessingService( dataService );
    }
}

FmeProcessingService.factory.$inject = [ 'dataService' ];
export default FmeProcessingService;
