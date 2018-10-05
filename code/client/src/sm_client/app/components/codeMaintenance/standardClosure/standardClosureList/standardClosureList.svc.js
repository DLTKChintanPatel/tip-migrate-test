// LINT_TAG 4DAB6489720E0D252C29081D257136D8F83114E19ABD1BAF9DFD33C7B7875C95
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