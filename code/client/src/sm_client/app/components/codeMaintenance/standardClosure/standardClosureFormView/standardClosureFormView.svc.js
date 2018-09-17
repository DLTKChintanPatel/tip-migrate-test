// LINT_TAG 18334554443977790889739127C89A68BCAE086E58CC6D920F016B64FC379375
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
