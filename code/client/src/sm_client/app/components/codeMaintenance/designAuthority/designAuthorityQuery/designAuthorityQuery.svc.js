// LINT_TAG E1A6F76DB1441ABD177AECD53BB08B19F5A4AF4A1C6C3875AA15EC9329D44509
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