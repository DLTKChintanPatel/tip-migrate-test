// LINT_TAG DEA8D3489D99333D4B4A53F44572D73F223922CDF045212F33BAC1D1D2F296AF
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