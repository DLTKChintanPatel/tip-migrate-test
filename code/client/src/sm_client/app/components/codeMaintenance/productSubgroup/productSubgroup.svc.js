// LINT_TAG 321DC0DE8B4C35DA0FD956251BAA3F44A2F7EBB49E4EC10A8AD0E568973E4D7F
'use strict';

class ProductSubgroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProductSubgroupService( dataService );
    }
}

ProductSubgroupService.factory.$inject = [ 'dataService' ];
export default ProductSubgroupService;
