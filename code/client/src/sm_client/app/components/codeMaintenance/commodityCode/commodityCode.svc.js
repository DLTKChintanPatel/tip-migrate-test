// LINT_TAG 1687998F77D9A797DAE344DC2803A116E8B92B37CA0F7ACF4A7E89A8EDFAD4D2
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
