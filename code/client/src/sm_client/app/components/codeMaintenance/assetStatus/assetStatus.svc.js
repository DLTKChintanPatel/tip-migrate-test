// LINT_TAG 24D4FD178A9665BC3EC87BA6DC5C5BF36EAEB591AC5390D1C2A67D869D0F2F5B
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
