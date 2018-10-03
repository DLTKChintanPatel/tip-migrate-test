// LINT_TAG C8149B48903EB8EC55DA3CD27D41E5EC72A683EBB26E5FEC254C00483D4B5CE4
'use strict';

class standardDispositionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionQueryService( dataService );
    }
}

standardDispositionQueryService.factory.$inject = [ 'dataService' ];
export default standardDispositionQueryService;