// LINT_TAG FD2696C3E4B8B67ECC4082A3ECA9C246CC9B1FBCEBBE6494CBBF1A363AE40724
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