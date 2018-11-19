// LINT_TAG 85952943B5E1BE6A4780AAF1AECBB945EB9E4A8CFD8ECC2B4A4BFBA2E009E8B8
'use strict';

class AssetClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetClassificationService( dataService );
    
    
    }
    
}

AssetClassificationService.factory.$inject = [ 'dataService' ];
export default AssetClassificationService;
