// LINT_TAG 9772523B233592E69CF1B5C4EC9EBBBDD8553E72ABB1B84CD0CFC4BEEB862214
'use strict';

class AssetRepairService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetRepairService( dataService );
    }
}

AssetRepairService.factory.$inject = [ 'dataService' ];
export default AssetRepairService;
