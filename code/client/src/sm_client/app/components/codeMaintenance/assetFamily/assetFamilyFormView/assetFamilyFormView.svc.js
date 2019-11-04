// LINT_TAG 35D5A57080EB9FC4FFAB5899640A1EA686DC0F941A9F6B79511104C74F5E7B02
'use strict';

class AssetFamilyFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateAssetFamily(params) {
        return this.dataService.saveOrUpdateAssetFamily(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AssetFamilyFormViewService(dataService);
    }
}

AssetFamilyFormViewService.factory.$inject = [ 'dataService' ];

export default AssetFamilyFormViewService;
