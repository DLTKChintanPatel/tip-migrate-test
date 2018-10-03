// LINT_TAG 590D8DD23F7DF63C19912C1D0367E4DD5C7DF28A3A92E2919F9FC24F13F90BB2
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