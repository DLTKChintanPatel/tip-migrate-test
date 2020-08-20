// LINT_TAG AF4E48B774EBA7CBFE8226BED4E2007B9E90218054723EFC9AAD08C87701C17A
'use strict';

class AssetCriticalitycodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetCriticalitycodeService( dataService );
    }

    listAssetCriticality(params) {
        return this.dataService.listAssetCriticality(params).then(result => result.data);
    }
}

AssetCriticalitycodeService.factory.$inject = [ 'dataService' ];
export default AssetCriticalitycodeService;
