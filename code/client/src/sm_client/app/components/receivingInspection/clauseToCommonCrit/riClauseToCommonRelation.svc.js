// LINT_TAG 3119D45F9FDE2326906540C95DD7146B2FB84C4DBEE9B3CF39EC130F8194F98F
'use strict';

class CommodityToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CommodityToCommonRelationService( dataService );
    }
}

CommodityToCommonRelationService.factory.$inject = [ 'dataService' ];
export default CommodityToCommonRelationService;
