// LINT_TAG 18187FFE006BBCA3E114E04A9D8E68B2D0B4739FCA119A8E8F1397DE65619E46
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
