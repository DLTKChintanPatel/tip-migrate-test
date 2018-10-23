// LINT_TAG 487EB5C48411A2C09E50063E47AD8A79609946B06CDAE4F89D01BB345558B2B7
'use strict';

class CommodityCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CommodityCodeService( dataService );
    }
}

CommodityCodeService.factory.$inject = [ 'dataService' ];
export default CommodityCodeService;
