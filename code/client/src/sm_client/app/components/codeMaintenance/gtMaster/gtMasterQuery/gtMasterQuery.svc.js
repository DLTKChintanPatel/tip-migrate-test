// LINT_TAG 269F5124FEF03D66506FCEE080155C38FDA4DDD27D00E76D8E19B550D6BF68E7
'use strict';

class gtMasterQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new gtMasterQueryService( dataService );
    }
}

gtMasterQueryService.factory.$inject = [ 'dataService' ];
export default gtMasterQueryService;
