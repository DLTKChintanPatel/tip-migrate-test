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