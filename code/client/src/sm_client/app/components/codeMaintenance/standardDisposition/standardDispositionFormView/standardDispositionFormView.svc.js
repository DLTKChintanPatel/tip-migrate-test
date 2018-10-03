// LINT_TAG EC60A4B0D6E0669EAFFC103628F3F928D7995D2D34AC32161B149E5364AEFD99
'use strict';

class standardDispositionFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionFormViewService( dataService );
    }
}

standardDispositionFormViewService.factory.$inject = [ 'dataService' ];
export default standardDispositionFormViewService;