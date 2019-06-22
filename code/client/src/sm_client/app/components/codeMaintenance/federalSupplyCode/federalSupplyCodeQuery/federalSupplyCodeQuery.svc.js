// LINT_TAG 2BE8307B896AAF69B2009D4270625A8D9F92B41E995E48305392708332024BB
'use strict';

class federalSupplyCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyCodeQueryService( dataService );
    }
}

federalSupplyCodeQueryService.factory.$inject = [ 'dataService' ];
export default federalSupplyCodeQueryService;
