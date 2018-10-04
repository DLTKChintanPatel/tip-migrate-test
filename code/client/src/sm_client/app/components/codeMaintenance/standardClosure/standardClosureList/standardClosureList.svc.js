// LINT_TAG E4D2F4EE527488B96603B33AED46230305372B1395390283C91D0A6C2757ED7F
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