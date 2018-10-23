// LINT_TAG 6ACB37B19601D1FFE73AD04BC53D6CDA0DF277C8BCB1D2F727E1B8441ACE864B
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
