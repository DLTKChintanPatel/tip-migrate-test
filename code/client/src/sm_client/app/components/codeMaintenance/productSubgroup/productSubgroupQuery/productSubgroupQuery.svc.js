// LINT_TAG 206E73B6E3A5017CED1A8F0A2F261B1EEBA9A274D566DD4F7DAFB07F6B7C4512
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
