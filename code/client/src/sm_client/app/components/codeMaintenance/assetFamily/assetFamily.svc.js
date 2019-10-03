// LINT_TAG B32EDCD02D03E3A67CBE9FCC27B4DB6CE8BB467FE32D10363D01C04E5B811701
'use strict';

class AssetFamilyService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    deleteOrReactivateAssetFamilyRecord(params) {
        return this.dataService.deleteOrReactivateAssetFamilyRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AssetFamilyService(dataService);
    }
}

AssetFamilyService.factory.$inject = [ 'dataService' ];

export default AssetFamilyService;