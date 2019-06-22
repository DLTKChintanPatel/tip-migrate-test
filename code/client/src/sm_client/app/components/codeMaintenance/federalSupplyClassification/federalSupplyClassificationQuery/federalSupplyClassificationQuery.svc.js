// LINT_TAG 3116C0D3A5A3700734E56245DDB5568BE6F59BB1056B861CB8AD9FA9E3E5B9DB
'use strict';

class federalSupplyClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyClassificationQueryService( dataService );
    }
}

federalSupplyClassificationQueryService.factory.$inject = [ 'dataService' ];
export default federalSupplyClassificationQueryService;
