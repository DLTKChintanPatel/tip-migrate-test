// LINT_TAG 22D5187F55856B6B6F6D365BD02416DCC19A1BCBB66C1B5CCA50850BDB4AF18
'use strict';

class designAuthorityQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new designAuthorityQueryService( dataService );
    }
}

designAuthorityQueryService.factory.$inject = [ 'dataService' ];
export default designAuthorityQueryService;