// LINT_TAG 5566EE905E4DF2E15495A8E22B6E67776A7FF21BEEBF0409AD17F26566A2216D
'use strict';

class AssetFamilyQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAssetFamilyList(params) {
        return this.dataService.getAssetFamilyList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AssetFamilyQueryService(dataService);
    }
}

AssetFamilyQueryService.factory.$inject = [ 'dataService' ];

export default AssetFamilyQueryService;