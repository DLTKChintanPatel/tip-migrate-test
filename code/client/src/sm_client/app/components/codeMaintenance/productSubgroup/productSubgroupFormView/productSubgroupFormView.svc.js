// LINT_TAG 8C4DD48DF182258ADF4ED2E47AB8A6CE8BE07254654A734AFDC3DE5D34179A07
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
