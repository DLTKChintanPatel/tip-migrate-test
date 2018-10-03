// LINT_TAG B358C0ECF27EF67AE17DF17E1DA924C7DD8B82E6F4E0C5B99F9F9E81CF369AE5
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
