// LINT_TAG 25143238F27C44603D338A71DB224151F528C5C096132C27592F472AFB04E83E
'use strict';

class AssetLimitationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetLimitationService( dataService );
    
    
    }
    
}

AssetLimitationService.factory.$inject = [ 'dataService' ];
export default AssetLimitationService;
