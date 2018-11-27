// LINT_TAG C8CA161DC9241C76D2017DDE3B5FAD0B3C19CDC80F0DA6D21EB021E00A5FAE2C
'use strict';

class industrialSecurityClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new industrialSecurityClassificationQueryService( dataService );
    }
}

industrialSecurityClassificationQueryService.factory.$inject = [ 'dataService' ];
export default industrialSecurityClassificationQueryService;
