// LINT_TAG 868FE7C83300D47BAA5FA2443105E9B742B697A7643E3244B29A87BAD80F1602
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
