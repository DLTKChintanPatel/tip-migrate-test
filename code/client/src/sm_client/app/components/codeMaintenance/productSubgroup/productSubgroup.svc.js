// LINT_TAG 28160D1B2B750877CF7EFA06E3770D8DD7A75E935A2E559BA1C78660604DFD30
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
