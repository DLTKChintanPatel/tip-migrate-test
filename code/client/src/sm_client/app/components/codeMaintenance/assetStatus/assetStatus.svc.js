// LINT_TAG 67C241FE3BC53B5EAE36A761102E3FEDD319715217A777DEAA0F0B2526905AFD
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
