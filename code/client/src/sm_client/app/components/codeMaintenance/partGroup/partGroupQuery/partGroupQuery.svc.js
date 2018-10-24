// LINT_TAG C65618AAFBD179FF6FE1CFDE59C7CC502E2BC5A711404CA4577423C9CFE6BB60
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
