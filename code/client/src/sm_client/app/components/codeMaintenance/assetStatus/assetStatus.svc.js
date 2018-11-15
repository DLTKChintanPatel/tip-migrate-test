// LINT_TAG 1BA521E8FA882241857C7488C51BF5BCCE677020029B871594666724A6C6CAAC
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
