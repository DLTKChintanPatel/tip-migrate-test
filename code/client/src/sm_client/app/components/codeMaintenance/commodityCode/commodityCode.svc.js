// LINT_TAG 9DB5D489C76F4D66A01296E518CC85D0356389D54C406A97DD462C11B074B88E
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
