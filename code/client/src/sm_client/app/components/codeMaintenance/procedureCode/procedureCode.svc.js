// LINT_TAG 5CBF52CE0EB114E2A0773FCB83F76C0D20FBF5F609B672A90FBDA8D29C01F1F3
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
