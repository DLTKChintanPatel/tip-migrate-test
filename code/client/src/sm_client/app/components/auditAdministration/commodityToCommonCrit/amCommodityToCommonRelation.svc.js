// LINT_TAG C0843872662EB27221537DB46D2C302DAA8B6AD5731666BB3E7235A7B01317C2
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
