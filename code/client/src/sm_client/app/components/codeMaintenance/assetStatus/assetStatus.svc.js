// LINT_TAG A0B925ED93FC4D0D349374C7E3E2875DA8B8E12BC4F14F5CDCB5C14704ED444B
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
