// LINT_TAG B97EBEB2774D0F0A1FFA3BBCA2DAB22F80819551F24260EAC6C5EFC2A4AEE545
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
