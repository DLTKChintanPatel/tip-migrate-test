// LINT_TAG B7D1C52F09D71AC2A60FB9F09588154C0F10FD6616A61C92E0BB5916973D033F
'use strict';

class caHumanFactoryCategoryQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findDMCategory(params) {
        return this.dataService.findDMCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new caHumanFactoryCategoryQueryService(dataService);
    }
}

caHumanFactoryCategoryQueryService.factory.$inject = ['dataService'];
export default caHumanFactoryCategoryQueryService;
