// LINT_TAG 7B6623E7C1991C0E6518BAD8AA6AF100E1F4E49D30DBA101117C8F131B200558
'use strict';

class productSubgroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productSubgroupListService( dataService );
    }
}

productSubgroupListService.factory.$inject = [ 'dataService' ];
export default productSubgroupListService;
