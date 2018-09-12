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