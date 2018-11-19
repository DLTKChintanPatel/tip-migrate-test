// LINT_TAG 4ED5A852961E47BFDB5E88306C0DED2126364CF0AE9BE195C8CFCF62AD4F3017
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
