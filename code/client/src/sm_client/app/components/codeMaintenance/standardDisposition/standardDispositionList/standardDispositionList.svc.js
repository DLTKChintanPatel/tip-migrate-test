// LINT_TAG 5E75975649ABA44825FEBB39124810FCB994948AF74B6423DA576D1D17F730DC
'use strict';

class standardDispositionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionListService( dataService );
    }
}

standardDispositionListService.factory.$inject = [ 'dataService' ];
export default standardDispositionListService;