// LINT_TAG FE7D891526D1F40CE63EE4009DD05E6C2E2DABD291A68CE36F8458BA4581D88E
'use strict';

class productSubgroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productSubgroupQueryService( dataService );
    }
}

productSubgroupQueryService.factory.$inject = [ 'dataService' ];
export default productSubgroupQueryService;
