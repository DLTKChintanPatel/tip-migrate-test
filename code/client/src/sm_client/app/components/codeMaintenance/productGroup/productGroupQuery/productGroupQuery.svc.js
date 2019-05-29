// LINT_TAG 330B8B3D48FFAAB8D9B041E95F9B1EFAF1B28B229BAB23B789D46A9BC7F57C72
'use strict';

class productGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productGroupQueryService( dataService );
    }
}

productGroupQueryService.factory.$inject = [ 'dataService' ];
export default productGroupQueryService;
