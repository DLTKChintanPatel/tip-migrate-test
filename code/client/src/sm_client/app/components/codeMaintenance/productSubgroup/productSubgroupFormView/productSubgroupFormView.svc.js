// LINT_TAG 24C00E35308B7C3F1FE8171058BB06A7B73196B9262359EBBF72269A9435E017
'use strict';

class productSubgroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productSubgroupFormViewService( dataService );
    }
}

productSubgroupFormViewService.factory.$inject = [ 'dataService' ];
export default productSubgroupFormViewService;
