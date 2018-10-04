// LINT_TAG A87C5B4A1F2062434DCCDB17A1E64989F8620B8FCB71E86EC6C61DBDFBE72EB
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