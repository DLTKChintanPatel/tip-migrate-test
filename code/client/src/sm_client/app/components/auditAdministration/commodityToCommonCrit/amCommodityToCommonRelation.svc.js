// LINT_TAG D0C30DB6761D8837913A72EF7D4D4DDE01489EDA70342EB20EBBAF7243EE7F8B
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
