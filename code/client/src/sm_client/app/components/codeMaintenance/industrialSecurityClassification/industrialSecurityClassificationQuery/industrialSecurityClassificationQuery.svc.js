// LINT_TAG 269F5124FEF03D66506FCEE080155C38FDA4DDD27D00E76D8E19B550D6BF68E7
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
