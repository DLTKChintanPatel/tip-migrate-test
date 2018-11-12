// LINT_TAG 8598C4EBD6B33793E30A890026C3E73A204E908F204483F0C44849090B5BC29D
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
