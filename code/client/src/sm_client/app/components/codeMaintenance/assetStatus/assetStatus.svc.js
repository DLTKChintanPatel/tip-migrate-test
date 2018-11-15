// LINT_TAG 665FD6FF2D21210B719B995F1D8F5DEAD00EAFDE99B74F3D6BB77262D934AB82
'use strict';

class AssetStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetStatusService( dataService );
    
    
    }
    
}

AssetStatusService.factory.$inject = [ 'dataService' ];
export default AssetStatusService;
