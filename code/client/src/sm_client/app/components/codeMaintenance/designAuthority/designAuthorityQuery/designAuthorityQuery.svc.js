// LINT_TAG 4AB4F9F713A92C280D68AEDB15793E7C967BBAE1793FC276D4732E2FF78FAECA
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