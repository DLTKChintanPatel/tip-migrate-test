// LINT_TAG 5F26A1762AF2CB1237203D6ECD9F3B6130C08414B133B445B6E1F64271B776AD
'use strict';

class ProductGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProductGroupService( dataService );
    }
}

ProductGroupService.factory.$inject = [ 'dataService' ];
export default ProductGroupService;
