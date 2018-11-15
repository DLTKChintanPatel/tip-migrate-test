// LINT_TAG E25AE08755D5F36D9F51B05EBDF258DB263E74E0FB963AEB48B24F13D4915E81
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
