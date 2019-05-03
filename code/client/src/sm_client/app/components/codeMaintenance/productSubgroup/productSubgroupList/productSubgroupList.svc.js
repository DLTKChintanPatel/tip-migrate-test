// LINT_TAG 40463C1B589F67F645DFB51B5A93A88AE714D5D434F60E0DF876AF60D72CC81E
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
