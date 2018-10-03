// LINT_TAG C8DD4CDB94753C7407D8227C891A63E5B20BDDB650E9FF64E34C460E9D73A522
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
