// LINT_TAG 82D77504B842842108D272CE56603A5182E0F9CD58D81E685580A07829D56717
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
