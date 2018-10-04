// LINT_TAG 82BC7BAF9A9686393EE7AE1E49FE06771519D35EF7E7F95A0274D8AC671E9A6E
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