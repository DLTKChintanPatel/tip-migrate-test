// LINT_TAG 473099673329863E6F33A1578504E65B543B5A2B02BCDEC9D565CF2E56CD9F79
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