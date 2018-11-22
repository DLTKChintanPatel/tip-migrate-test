// LINT_TAG 62269277CFB0715324CEA4F770E35F3F33B6B7C7DD4C2B09FDFC75066BD8C894
'use strict';

class AssetStatusService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AssetStatusService(dataService);
    }

    getAssetStatus(params) {
        return this.dataService.getAssetStatus(params).then(result => result.data);
    }
}

AssetStatusService.factory.$inject = ['dataService'];
export default AssetStatusService;
