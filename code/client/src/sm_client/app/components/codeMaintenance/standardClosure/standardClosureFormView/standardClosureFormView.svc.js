'use strict';

class standardClosureFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureFormViewService( dataService );
    }
}

standardClosureFormViewService.factory.$inject = [ 'dataService' ];
export default standardClosureFormViewService;
