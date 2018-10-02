// LINT_TAG 47BFB8C9828372DEBD19A7DACE67C80FBF93E22C773E22D44780A1CFABD3B7AA
'use strict';

class workOrderTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeQueryService( dataService );
    }
}

workOrderTypeQueryService.factory.$inject = [ 'dataService' ];
export default workOrderTypeQueryService;