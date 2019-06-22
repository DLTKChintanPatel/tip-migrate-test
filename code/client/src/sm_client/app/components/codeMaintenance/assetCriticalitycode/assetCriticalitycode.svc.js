// LINT_TAG 7805210EDEA1D5E9B030AD86771F3916E8283B19FD43BFC42672E442BE1C561F
'use strict';

class AssetCriticalitycodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetCriticalitycodeService( dataService );
    
    
    }
    
}

AssetCriticalitycodeService.factory.$inject = [ 'dataService' ];
export default AssetCriticalitycodeService;
