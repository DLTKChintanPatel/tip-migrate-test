// LINT_TAG DF44CCD91E5EE6F42606627E72FB6EC657E5B81AC5AE13DBEB2A91E4A8957D1
'use strict';

class industrialSecurityClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new industrialSecurityClassificationFormViewService( dataService );
    }
}

industrialSecurityClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default industrialSecurityClassificationFormViewService;
