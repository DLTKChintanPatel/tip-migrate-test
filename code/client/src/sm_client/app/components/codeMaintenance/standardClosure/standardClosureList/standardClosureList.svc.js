// LINT_TAG BA6BC2D9EDD0463799004CE1EB4B21DEE6E757C952341D423123559328B048AE
'use strict';

class standardClosureListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureListService( dataService );
    }
}

standardClosureListService.factory.$inject = [ 'dataService' ];
export default standardClosureListService;