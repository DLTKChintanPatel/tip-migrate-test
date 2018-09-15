// LINT_TAG 518D07857E40E57B6AF4F0F59F35CD802DD3C9549ED1AA63CBEC370063379382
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
