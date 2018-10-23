// LINT_TAG 7D49EA0129254C21D31E2FA13798B81B97F60FD5D7007E2EC9422BE03BC473BB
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
