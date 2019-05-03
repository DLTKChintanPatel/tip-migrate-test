// LINT_TAG C92E6EFAA936D61E0D20DC41F067A878B70B75952AA534B63883EA117655E998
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
