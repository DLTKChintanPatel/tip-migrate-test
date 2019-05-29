// LINT_TAG 45E386B0837700CEDA2395BC69EE934D770900384B4A73082E81E0A58F787D1E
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
