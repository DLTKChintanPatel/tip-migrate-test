// LINT_TAG 951B2DA1611779ACD2A2F90FAEB19280BFEDCC4422819188039D6DDC4456A941
'use strict';

class processCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeQueryService( dataService );
    }
}

processCodeQueryService.factory.$inject = [ 'dataService' ];
export default processCodeQueryService;