// LINT_TAG 2335CCAB5627688416633EA1C54DF2D1BB9D2CA850D5F171CFAC61213B2EF4F6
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
