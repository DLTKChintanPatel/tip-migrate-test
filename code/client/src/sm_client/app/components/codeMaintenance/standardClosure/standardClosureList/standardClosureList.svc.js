// LINT_TAG C11BF16A78402984AC30C8E0A63155C909ABFA9C62557D9E37469BD8280231BE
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