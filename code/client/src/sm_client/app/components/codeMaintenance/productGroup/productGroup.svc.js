// LINT_TAG 57FD71965F075DE3B46BDA9B74244D8E6682E0F7751FD9C086BF4393AE05935D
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
